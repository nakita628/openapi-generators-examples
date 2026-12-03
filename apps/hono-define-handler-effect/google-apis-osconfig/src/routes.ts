import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AptRepositorySchema = Schema.Struct({
  archiveType: Schema.optionalKey(
    Schema.Literals(['ARCHIVE_TYPE_UNSPECIFIED', 'DEB', 'DEB_SRC']).annotate({
      description: 'Type of archive files in this repository. The default behavior is DEB.',
    }),
  ),
  components: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. List of components for this repository. Must contain at least one item.',
    }),
  ),
  distribution: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Distribution of this repository.' }),
  ),
  gpgKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URI of the key file for this repository. The agent maintains a keyring at `/etc/apt/trusted.gpg.d/osconfig_agent_managed.gpg` containing all the keys in any applied guest policy.',
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. URI for this repository.' }),
  ),
}).annotate({
  description:
    'Represents a single Apt package repository. This repository is added to a repo file that is stored at `/etc/apt/sources.list.d/google_osconfig.list`.',
})

export type AptRepository = Schema.Schema.Type<typeof AptRepositorySchema>

export const AptSettingsSchema = Schema.Struct({
  excludes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of packages to exclude from update. These packages will be excluded',
    }),
  ),
  exclusivePackages: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'An exclusive list of packages to be updated. These are the only packages that will be updated. If these packages are not installed, they will be ignored. This field cannot be specified with any other patch configuration fields.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'DIST', 'UPGRADE']).annotate({
      description:
        'By changing the type to DIST, the patching is performed using `apt-get dist-upgrade` instead.',
    }),
  ),
}).annotate({
  description:
    'Apt patching is completed by executing `apt-get update && apt-get upgrade`. Additional options can be set to control how this is executed.',
})

export type AptSettings = Schema.Schema.Type<typeof AptSettingsSchema>

export const AssignmentGroupLabelSchema = Schema.Struct({
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Google Compute Engine instance labels that must be present for an instance to be included in this assignment group.',
    }),
  ),
}).annotate({
  description:
    'Represents a group of VM intances that can be identified as having all these labels, for example "env=prod and app=web".',
})

export type AssignmentGroupLabel = Schema.Schema.Type<typeof AssignmentGroupLabelSchema>

export const AssignmentOsTypeSchema = Schema.Struct({
  osArchitecture: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Targets VM instances with OS Inventory enabled and having the following OS architecture.',
    }),
  ),
  osShortName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Targets VM instances with OS Inventory enabled and having the following OS short name, for example "debian" or "windows".',
    }),
  ),
  osVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Targets VM instances with OS Inventory enabled and having the following following OS version.',
    }),
  ),
}).annotate({ description: 'Defines the criteria for selecting VM Instances by OS type.' })

export type AssignmentOsType = Schema.Schema.Type<typeof AssignmentOsTypeSchema>

export const AssignmentSchema = Schema.Struct({
  groupLabels: Schema.optionalKey(
    Schema.Array(AssignmentGroupLabelSchema).annotate({
      description:
        'Targets instances matching at least one of these label sets. This allows an assignment to target disparate groups, for example "env=prod or env=staging".',
    }),
  ),
  instanceNamePrefixes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Targets VM instances whose name starts with one of these prefixes. Like labels, this is another way to group VM instances when targeting configs, for example prefix="prod-". Only supported for project-level policies.',
    }),
  ),
  instances: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Targets any of the instances specified. Instances are specified by their URI in the form `zones/[ZONE]/instances/[INSTANCE_NAME]`. Instance targeting is uncommon and is supported to facilitate the management of changes by the instance or to target specific VM instances for development and testing. Only supported for project-level policies and must reference instances within this project.',
    }),
  ),
  osTypes: Schema.optionalKey(
    Schema.Array(AssignmentOsTypeSchema).annotate({
      description:
        'Targets VM instances matching at least one of the following OS types. VM instances must match all supplied criteria for a given OsType to be included.',
    }),
  ),
  zones: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Targets instances in any of these zones. Leave empty to target instances in any zone. Zonal targeting is uncommon and is supported to facilitate the management of changes by zone.',
    }),
  ),
}).annotate({
  description:
    'An assignment represents the group or groups of VM instances that the policy applies to. If an assignment is empty, it applies to all VM instances. Otherwise, the targeted VM instances must meet all the criteria specified. So if both labels and zones are specified, the policy applies to VM instances with those labels and in those zones.',
})

export type Assignment = Schema.Schema.Type<typeof AssignmentSchema>

export const CancelPatchJobRequestSchema = Schema.Struct({}).annotate({
  description: 'Message for canceling a patch job.',
})

export type CancelPatchJobRequest = Schema.Schema.Type<typeof CancelPatchJobRequestSchema>

export const GooRepositorySchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The name of the repository.' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The url of the repository.' }),
  ),
}).annotate({
  description:
    'Represents a Goo package repository. These is added to a repo file that is stored at C:/ProgramData/GooGet/repos/google_osconfig.repo.',
})

export type GooRepository = Schema.Schema.Type<typeof GooRepositorySchema>

export const YumRepositorySchema = Schema.Struct({
  baseUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The location of the repository directory.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The display name of the repository.' }),
  ),
  gpgKeys: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'URIs of GPG keys.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A one word, unique name for this repository. This is the `repo id` in the Yum config file and also the `display_name` if `display_name` is omitted. This id is also used as the unique identifier when checking for guest policy conflicts.',
    }),
  ),
}).annotate({
  description:
    'Represents a single Yum package repository. This repository is added to a repo file that is stored at `/etc/yum.repos.d/google_osconfig.repo`.',
})

export type YumRepository = Schema.Schema.Type<typeof YumRepositorySchema>

export const ZypperRepositorySchema = Schema.Struct({
  baseUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The location of the repository directory.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The display name of the repository.' }),
  ),
  gpgKeys: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'URIs of GPG keys.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A one word, unique name for this repository. This is the `repo id` in the zypper config file and also the `display_name` if `display_name` is omitted. This id is also used as the unique identifier when checking for guest policy conflicts.',
    }),
  ),
}).annotate({
  description:
    'Represents a single Zypper package repository. This repository is added to a repo file that is stored at `/etc/zypp/repos.d/google_osconfig.repo`.',
})

export type ZypperRepository = Schema.Schema.Type<typeof ZypperRepositorySchema>

export const PackageRepositorySchema = Schema.Struct({
  apt: Schema.optionalKey(AptRepositorySchema.annotate({ description: 'An Apt Repository.' })),
  goo: Schema.optionalKey(GooRepositorySchema.annotate({ description: 'A Goo Repository.' })),
  yum: Schema.optionalKey(YumRepositorySchema.annotate({ description: 'A Yum Repository.' })),
  zypper: Schema.optionalKey(
    ZypperRepositorySchema.annotate({ description: 'A Zypper Repository.' }),
  ),
}).annotate({ description: 'A package repository.' })

export type PackageRepository = Schema.Schema.Type<typeof PackageRepositorySchema>

export const EffectiveGuestPolicySourcedPackageRepositorySchema = Schema.Struct({
  packageRepository: Schema.optionalKey(
    PackageRepositorySchema.annotate({
      description: 'A software package repository to configure on the VM instance.',
    }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the guest policy providing this config.' }),
  ),
}).annotate({ description: 'A guest policy package repository including its source.' })

export type EffectiveGuestPolicySourcedPackageRepository = Schema.Schema.Type<
  typeof EffectiveGuestPolicySourcedPackageRepositorySchema
>

export const PackageSchema = Schema.Struct({
  desiredState: Schema.optionalKey(
    Schema.Literals(['DESIRED_STATE_UNSPECIFIED', 'INSTALLED', 'UPDATED', 'REMOVED']).annotate({
      description:
        'The desired_state the agent should maintain for this package. The default is to ensure the package is installed.',
    }),
  ),
  manager: Schema.optionalKey(
    Schema.Literals(['MANAGER_UNSPECIFIED', 'ANY', 'APT', 'YUM', 'ZYPPER', 'GOO']).annotate({
      description:
        'Type of package manager that can be used to install this package. If a system does not have the package manager, the package is not installed or removed no error message is returned. By default, or if you specify `ANY`, the agent attempts to install and remove this package using the default package manager. This is useful when creating a policy that applies to different types of systems. The default behavior is ANY.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The name of the package. A package is uniquely identified for conflict validation by checking the package name and the manager(s) that the package targets.',
    }),
  ),
}).annotate({
  description:
    'Package is a reference to the software package to be installed or removed. The agent on the VM instance uses the system package manager to apply the config. These are the commands that the agent uses to install or remove packages. Apt install: `apt-get update && apt-get -y install package1 package2 package3` remove: `apt-get -y remove package1 package2 package3` Yum install: `yum -y install package1 package2 package3` remove: `yum -y remove package1 package2 package3` Zypper install: `zypper install package1 package2 package3` remove: `zypper rm package1 package2` Googet install: `googet -noconfirm install package1 package2 package3` remove: `googet -noconfirm remove package1 package2 package3`',
})

export type Package = Schema.Schema.Type<typeof PackageSchema>

export const EffectiveGuestPolicySourcedPackageSchema = Schema.Struct({
  package: Schema.optionalKey(
    PackageSchema.annotate({ description: 'A software package to configure on the VM instance.' }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the guest policy providing this config.' }),
  ),
}).annotate({ description: 'A guest policy package including its source.' })

export type EffectiveGuestPolicySourcedPackage = Schema.Schema.Type<
  typeof EffectiveGuestPolicySourcedPackageSchema
>

export const SoftwareRecipeArtifactGcsSchema = Schema.Struct({
  bucket: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Bucket of the Google Cloud Storage object. Given an example URL: `https://storage.googleapis.com/my-bucket/foo/bar#1234567` this value would be `my-bucket`.',
    }),
  ),
  generation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Must be provided if allow_insecure is false. Generation number of the Google Cloud Storage object. `https://storage.googleapis.com/my-bucket/foo/bar#1234567` this value would be `1234567`.',
    }),
  ),
  object: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the Google Cloud Storage object. As specified [here] (https://cloud.google.com/storage/docs/naming#objectnames) Given an example URL: `https://storage.googleapis.com/my-bucket/foo/bar#1234567` this value would be `foo/bar`.',
    }),
  ),
}).annotate({ description: 'Specifies an artifact available as a Google Cloud Storage object.' })

export type SoftwareRecipeArtifactGcs = Schema.Schema.Type<typeof SoftwareRecipeArtifactGcsSchema>

export const SoftwareRecipeArtifactRemoteSchema = Schema.Struct({
  checksum: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Must be provided if `allow_insecure` is `false`. SHA256 checksum in hex format, to compare to the checksum of the artifact. If the checksum is not empty and it doesn't match the artifact then the recipe installation fails before running any of the steps.",
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URI from which to fetch the object. It should contain both the protocol and path following the format {protocol}://{location}.',
    }),
  ),
}).annotate({ description: 'Specifies an artifact available via some URI.' })

export type SoftwareRecipeArtifactRemote = Schema.Schema.Type<
  typeof SoftwareRecipeArtifactRemoteSchema
>

export const SoftwareRecipeArtifactSchema = Schema.Struct({
  allowInsecure: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Defaults to false. When false, recipes are subject to validations based on the artifact type: Remote: A checksum must be specified, and only protocols with transport-layer security are permitted. GCS: An object generation number must be specified.',
    }),
  ),
  gcs: Schema.optionalKey(
    SoftwareRecipeArtifactGcsSchema.annotate({ description: 'A Google Cloud Storage artifact.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Id of the artifact, which the installation and update steps of this recipe can reference. Artifacts in a recipe cannot have the same id.',
    }),
  ),
  remote: Schema.optionalKey(
    SoftwareRecipeArtifactRemoteSchema.annotate({ description: 'A generic remote artifact.' }),
  ),
}).annotate({ description: 'Specifies a resource to be used in the recipe.' })

export type SoftwareRecipeArtifact = Schema.Schema.Type<typeof SoftwareRecipeArtifactSchema>

export const SoftwareRecipeStepExtractArchiveSchema = Schema.Struct({
  artifactId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The id of the relevant artifact in the recipe.',
    }),
  ),
  destination: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Directory to extract archive to. Defaults to `/` on Linux or `C:\\` on Windows.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'ARCHIVE_TYPE_UNSPECIFIED',
      'TAR',
      'TAR_GZIP',
      'TAR_BZIP',
      'TAR_LZMA',
      'TAR_XZ',
      'ZIP',
    ]).annotate({ description: 'Required. The type of the archive to extract.' }),
  ),
}).annotate({
  description: 'Extracts an archive of the type specified in the specified directory.',
})

export type SoftwareRecipeStepExtractArchive = Schema.Schema.Type<
  typeof SoftwareRecipeStepExtractArchiveSchema
>

export const SoftwareRecipeStepInstallDpkgSchema = Schema.Struct({
  artifactId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The id of the relevant artifact in the recipe.',
    }),
  ),
}).annotate({ description: 'Installs a deb via dpkg.' })

export type SoftwareRecipeStepInstallDpkg = Schema.Schema.Type<
  typeof SoftwareRecipeStepInstallDpkgSchema
>

export const SoftwareRecipeStepCopyFileSchema = Schema.Struct({
  artifactId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The id of the relevant artifact in the recipe.',
    }),
  ),
  destination: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The absolute path on the instance to put the file.',
    }),
  ),
  overwrite: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to allow this step to overwrite existing files. If this is false and the file already exists the file is not overwritten and the step is considered a success. Defaults to false.',
    }),
  ),
  permissions: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Consists of three octal digits which represent, in order, the permissions of the owner, group, and other users for the file (similarly to the numeric mode used in the linux chmod utility). Each digit represents a three bit number with the 4 bit corresponding to the read permissions, the 2 bit corresponds to the write bit, and the one bit corresponds to the execute permission. Default behavior is 755. Below are some examples of permissions and their associated values: read, write, and execute: 7 read and execute: 5 read and write: 6 read only: 4',
    }),
  ),
}).annotate({ description: 'Copies the artifact to the specified path on the instance.' })

export type SoftwareRecipeStepCopyFile = Schema.Schema.Type<typeof SoftwareRecipeStepCopyFileSchema>

export const SoftwareRecipeStepExecFileSchema = Schema.Struct({
  allowedExitCodes: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Defaults to [0]. A list of possible return values that the program can return to indicate a success.',
    }),
  ),
  args: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Arguments to be passed to the provided executable.',
    }),
  ),
  artifactId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the relevant artifact in the recipe.' }),
  ),
  localPath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The absolute path of the file on the local filesystem.',
    }),
  ),
}).annotate({ description: 'Executes an artifact or local file.' })

export type SoftwareRecipeStepExecFile = Schema.Schema.Type<typeof SoftwareRecipeStepExecFileSchema>

export const SoftwareRecipeStepInstallMsiSchema = Schema.Struct({
  allowedExitCodes: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Return codes that indicate that the software installed or updated successfully. Behaviour defaults to [0]',
    }),
  ),
  artifactId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The id of the relevant artifact in the recipe.',
    }),
  ),
  flags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The flags to use when installing the MSI defaults to ["/i"] (i.e. the install flag).',
    }),
  ),
}).annotate({ description: 'Installs an MSI file.' })

export type SoftwareRecipeStepInstallMsi = Schema.Schema.Type<
  typeof SoftwareRecipeStepInstallMsiSchema
>

export const SoftwareRecipeStepInstallRpmSchema = Schema.Struct({
  artifactId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The id of the relevant artifact in the recipe.',
    }),
  ),
}).annotate({ description: 'Installs an rpm file via the rpm utility.' })

export type SoftwareRecipeStepInstallRpm = Schema.Schema.Type<
  typeof SoftwareRecipeStepInstallRpmSchema
>

export const SoftwareRecipeStepRunScriptSchema = Schema.Struct({
  allowedExitCodes: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Return codes that indicate that the software installed or updated successfully. Behaviour defaults to [0]',
    }),
  ),
  interpreter: Schema.optionalKey(
    Schema.Literals(['INTERPRETER_UNSPECIFIED', 'SHELL', 'POWERSHELL']).annotate({
      description:
        'The script interpreter to use to run the script. If no interpreter is specified the script is executed directly, which likely only succeed for scripts with [shebang lines](https://en.wikipedia.org/wiki/Shebang_\\(Unix\\)).',
    }),
  ),
  script: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The shell script to be executed.' }),
  ),
}).annotate({ description: 'Runs a script through an interpreter.' })

export type SoftwareRecipeStepRunScript = Schema.Schema.Type<
  typeof SoftwareRecipeStepRunScriptSchema
>

export const SoftwareRecipeStepSchema = Schema.Struct({
  archiveExtraction: Schema.optionalKey(
    SoftwareRecipeStepExtractArchiveSchema.annotate({
      description: 'Extracts an archive into the specified directory.',
    }),
  ),
  dpkgInstallation: Schema.optionalKey(
    SoftwareRecipeStepInstallDpkgSchema.annotate({ description: 'Installs a deb file via dpkg.' }),
  ),
  fileCopy: Schema.optionalKey(
    SoftwareRecipeStepCopyFileSchema.annotate({ description: 'Copies a file onto the instance.' }),
  ),
  fileExec: Schema.optionalKey(
    SoftwareRecipeStepExecFileSchema.annotate({
      description: 'Executes an artifact or local file.',
    }),
  ),
  msiInstallation: Schema.optionalKey(
    SoftwareRecipeStepInstallMsiSchema.annotate({ description: 'Installs an MSI file.' }),
  ),
  rpmInstallation: Schema.optionalKey(
    SoftwareRecipeStepInstallRpmSchema.annotate({
      description: 'Installs an rpm file via the rpm utility.',
    }),
  ),
  scriptRun: Schema.optionalKey(
    SoftwareRecipeStepRunScriptSchema.annotate({ description: 'Runs commands in a shell.' }),
  ),
}).annotate({
  description: 'An action that can be taken as part of installing or updating a recipe.',
})

export type SoftwareRecipeStep = Schema.Schema.Type<typeof SoftwareRecipeStepSchema>

export const SoftwareRecipeSchema = Schema.Struct({
  artifacts: Schema.optionalKey(
    Schema.Array(SoftwareRecipeArtifactSchema).annotate({
      description: 'Resources available to be used in the steps in the recipe.',
    }),
  ),
  desiredState: Schema.optionalKey(
    Schema.Literals(['DESIRED_STATE_UNSPECIFIED', 'INSTALLED', 'UPDATED', 'REMOVED']).annotate({
      description:
        "Default is INSTALLED. The desired state the agent should maintain for this recipe. INSTALLED: The software recipe is installed on the instance but won't be updated to new versions. UPDATED: The software recipe is installed on the instance. The recipe is updated to a higher version, if a higher version of the recipe is assigned to this instance. REMOVE: Remove is unsupported for software recipes and attempts to create or update a recipe to the REMOVE state is rejected.",
    }),
  ),
  installSteps: Schema.optionalKey(
    Schema.Array(SoftwareRecipeStepSchema).annotate({
      description:
        'Actions to be taken for installing this recipe. On failure it stops executing steps and does not attempt another installation. Any steps taken (including partially completed steps) are not rolled back.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Unique identifier for the recipe. Only one recipe with a given name is installed on an instance. Names are also used to identify resources which helps to determine whether guest policies have conflicts. This means that requests to create multiple recipes with the same name and version are rejected since they could potentially have conflicting assignments.',
    }),
  ),
  updateSteps: Schema.optionalKey(
    Schema.Array(SoftwareRecipeStepSchema).annotate({
      description:
        'Actions to be taken for updating this recipe. On failure it stops executing steps and does not attempt another update for this recipe. Any steps taken (including partially completed steps) are not rolled back.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version of this software recipe. Version can be up to 4 period separated numbers (e.g. 12.34.56.78).',
    }),
  ),
}).annotate({
  description:
    'A software recipe is a set of instructions for installing and configuring a piece of software. It consists of a set of artifacts that are downloaded, and a set of steps that install, configure, and/or update the software. Recipes support installing and updating software from artifacts in the following formats: Zip archive, Tar archive, Windows MSI, Debian package, and RPM package. Additionally, recipes support executing a script (either defined in a file or directly in this api) in bash, sh, cmd, and powershell. Updating a software recipe If a recipe is assigned to an instance and there is a recipe with the same name but a lower version already installed and the assigned state of the recipe is `UPDATED`, then the recipe is updated to the new version. Script Working Directories Each script or execution step is run in its own temporary directory which is deleted after completing the step.',
})

export type SoftwareRecipe = Schema.Schema.Type<typeof SoftwareRecipeSchema>

export const EffectiveGuestPolicySourcedSoftwareRecipeSchema = Schema.Struct({
  softwareRecipe: Schema.optionalKey(
    SoftwareRecipeSchema.annotate({
      description: 'A software recipe to configure on the VM instance.',
    }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the guest policy providing this config.' }),
  ),
}).annotate({ description: 'A guest policy recipe including its source.' })

export type EffectiveGuestPolicySourcedSoftwareRecipe = Schema.Schema.Type<
  typeof EffectiveGuestPolicySourcedSoftwareRecipeSchema
>

export const EffectiveGuestPolicySchema = Schema.Struct({
  packageRepositories: Schema.optionalKey(
    Schema.Array(EffectiveGuestPolicySourcedPackageRepositorySchema).annotate({
      description: 'List of package repository configurations assigned to the VM instance.',
    }),
  ),
  packages: Schema.optionalKey(
    Schema.Array(EffectiveGuestPolicySourcedPackageSchema).annotate({
      description: 'List of package configurations assigned to the VM instance.',
    }),
  ),
  softwareRecipes: Schema.optionalKey(
    Schema.Array(EffectiveGuestPolicySourcedSoftwareRecipeSchema).annotate({
      description: 'List of recipes assigned to the VM instance.',
    }),
  ),
}).annotate({ description: 'The effective guest policy that applies to a VM instance.' })

export type EffectiveGuestPolicy = Schema.Schema.Type<typeof EffectiveGuestPolicySchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const GcsObjectSchema = Schema.Struct({
  bucket: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Bucket of the Google Cloud Storage object.' }),
  ),
  generationNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Generation number of the Google Cloud Storage object. This is used to ensure that the ExecStep specified by this PatchJob does not change.',
    }),
  ),
  object: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Name of the Google Cloud Storage object.' }),
  ),
}).annotate({ description: 'Google Cloud Storage object representation.' })

export type GcsObject = Schema.Schema.Type<typeof GcsObjectSchema>

export const ExecStepConfigSchema = Schema.Struct({
  allowedSuccessCodes: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Defaults to [0]. A list of possible return values that the execution can return to indicate a success.',
    }),
  ),
  gcsObject: Schema.optionalKey(
    GcsObjectSchema.annotate({
      description: 'A Google Cloud Storage object containing the executable.',
    }),
  ),
  interpreter: Schema.optionalKey(
    Schema.Literals(['INTERPRETER_UNSPECIFIED', 'NONE', 'SHELL', 'POWERSHELL']).annotate({
      description:
        'The script interpreter to use to run the script. If no interpreter is specified the script will be executed directly, which will likely only succeed for scripts with [shebang lines] (https://en.wikipedia.org/wiki/Shebang_\\(Unix\\)).',
    }),
  ),
  localPath: Schema.optionalKey(
    Schema.String.annotate({ description: 'An absolute path to the executable on the VM.' }),
  ),
}).annotate({ description: 'Common configurations for an ExecStep.' })

export type ExecStepConfig = Schema.Schema.Type<typeof ExecStepConfigSchema>

export const ExecStepSchema = Schema.Struct({
  linuxExecStepConfig: Schema.optionalKey(
    ExecStepConfigSchema.annotate({
      description: 'The ExecStepConfig for all Linux VMs targeted by the PatchJob.',
    }),
  ),
  windowsExecStepConfig: Schema.optionalKey(
    ExecStepConfigSchema.annotate({
      description: 'The ExecStepConfig for all Windows VMs targeted by the PatchJob.',
    }),
  ),
}).annotate({ description: 'A step that runs an executable for a PatchJob.' })

export type ExecStep = Schema.Schema.Type<typeof ExecStepSchema>

export const PatchInstanceFilterGroupLabelSchema = Schema.Struct({
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Compute Engine instance labels that must be present for a VM instance to be targeted by this filter.',
    }),
  ),
}).annotate({
  description:
    'Represents a group of VMs that can be identified as having all these labels, for example "env=prod and app=web".',
})

export type PatchInstanceFilterGroupLabel = Schema.Schema.Type<
  typeof PatchInstanceFilterGroupLabelSchema
>

export const PatchInstanceFilterSchema = Schema.Struct({
  all: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Target all VM instances in the project. If true, no other criteria is permitted.',
    }),
  ),
  groupLabels: Schema.optionalKey(
    Schema.Array(PatchInstanceFilterGroupLabelSchema).annotate({
      description:
        'Targets VM instances matching at least one of these label sets. This allows targeting of disparate groups, for example "env=prod or env=staging".',
    }),
  ),
  instanceNamePrefixes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Targets VMs whose name starts with one of these prefixes. Similar to labels, this is another way to group VMs when targeting configs, for example prefix="prod-".',
    }),
  ),
  instances: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Targets any of the VM instances specified. Instances are specified by their URI in the form `zones/[ZONE]/instances/[INSTANCE_NAME]`, `projects/[PROJECT_ID]/zones/[ZONE]/instances/[INSTANCE_NAME]`, or `https://www.googleapis.com/compute/v1/projects/[PROJECT_ID]/zones/[ZONE]/instances/[INSTANCE_NAME]`',
    }),
  ),
  zones: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Targets VM instances in ANY of these zones. Leave empty to target VM instances in any zone.',
    }),
  ),
}).annotate({
  description:
    'A filter to target VM instances for patching. The targeted VMs must meet all criteria specified. So if both labels and zones are specified, the patch job targets only VMs with those labels and in those zones.',
})

export type PatchInstanceFilter = Schema.Schema.Type<typeof PatchInstanceFilterSchema>

export const GooSettingsSchema = Schema.Struct({}).annotate({
  description: 'Googet patching is performed by running `googet update`.',
})

export type GooSettings = Schema.Schema.Type<typeof GooSettingsSchema>

export const WindowsUpdateSettingsSchema = Schema.Struct({
  classifications: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'CLASSIFICATION_UNSPECIFIED',
        'CRITICAL',
        'SECURITY',
        'DEFINITION',
        'DRIVER',
        'FEATURE_PACK',
        'SERVICE_PACK',
        'TOOL',
        'UPDATE_ROLLUP',
        'UPDATE',
      ]),
    ).annotate({
      description:
        'Only apply updates of these windows update classifications. If empty, all updates are applied.',
    }),
  ),
  excludes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of KBs to exclude from update.' }),
  ),
  exclusivePatches: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'An exclusive list of kbs to be updated. These are the only patches that will be updated. This field must not be used with other patch configurations.',
    }),
  ),
}).annotate({ description: 'Windows patching is performed using the Windows Update Agent.' })

export type WindowsUpdateSettings = Schema.Schema.Type<typeof WindowsUpdateSettingsSchema>

export const YumSettingsSchema = Schema.Struct({
  excludes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of packages to exclude from update. These packages are excluded by using the yum `--exclude` flag.',
    }),
  ),
  exclusivePackages: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'An exclusive list of packages to be updated. These are the only packages that will be updated. If these packages are not installed, they will be ignored. This field must not be specified with any other patch configuration fields.',
    }),
  ),
  minimal: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Will cause patch to run `yum update-minimal` instead.',
    }),
  ),
  security: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Adds the `--security` flag to `yum update`. Not supported on all platforms.',
    }),
  ),
}).annotate({
  description:
    'Yum patching is performed by executing `yum update`. Additional options can be set to control how this is executed. Note that not all settings are supported on all platforms.',
})

export type YumSettings = Schema.Schema.Type<typeof YumSettingsSchema>

export const ZypperSettingsSchema = Schema.Struct({
  categories: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Install only patches with these categories. Common categories include security, recommended, and feature.',
    }),
  ),
  excludes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of patches to exclude from update.',
    }),
  ),
  exclusivePatches: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "An exclusive list of patches to be updated. These are the only patches that will be installed using 'zypper patch patch:' command. This field must not be used with any other patch configuration fields.",
    }),
  ),
  severities: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Install only patches with these severities. Common severities include critical, important, moderate, and low.',
    }),
  ),
  withOptional: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Adds the `--with-optional` flag to `zypper patch`.' }),
  ),
  withUpdate: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Adds the `--with-update` flag, to `zypper patch`.' }),
  ),
}).annotate({
  description:
    'Zypper patching is performed by running `zypper patch`. See also https://en.opensuse.org/SDB:Zypper_manual.',
})

export type ZypperSettings = Schema.Schema.Type<typeof ZypperSettingsSchema>

export const PatchConfigSchema = Schema.Struct({
  apt: Schema.optionalKey(
    AptSettingsSchema.annotate({
      description:
        'Apt update settings. Use this setting to override the default `apt` patch rules.',
    }),
  ),
  goo: Schema.optionalKey(
    GooSettingsSchema.annotate({
      description:
        'Goo update settings. Use this setting to override the default `goo` patch rules.',
    }),
  ),
  migInstancesAllowed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Allows the patch job to run on Managed instance groups (MIGs).',
    }),
  ),
  postStep: Schema.optionalKey(
    ExecStepSchema.annotate({ description: 'The `ExecStep` to run after the patch update.' }),
  ),
  preStep: Schema.optionalKey(
    ExecStepSchema.annotate({ description: 'The `ExecStep` to run before the patch update.' }),
  ),
  rebootConfig: Schema.optionalKey(
    Schema.Literals(['REBOOT_CONFIG_UNSPECIFIED', 'DEFAULT', 'ALWAYS', 'NEVER']).annotate({
      description: 'Post-patch reboot settings.',
    }),
  ),
  windowsUpdate: Schema.optionalKey(
    WindowsUpdateSettingsSchema.annotate({
      description: 'Windows update settings. Use this override the default windows patch rules.',
    }),
  ),
  yum: Schema.optionalKey(
    YumSettingsSchema.annotate({
      description:
        'Yum update settings. Use this setting to override the default `yum` patch rules.',
    }),
  ),
  zypper: Schema.optionalKey(
    ZypperSettingsSchema.annotate({
      description:
        'Zypper update settings. Use this setting to override the default `zypper` patch rules.',
    }),
  ),
}).annotate({
  description:
    'Patch configuration specifications. Contains details on how to apply the patch(es) to a VM instance.',
})

export type PatchConfig = Schema.Schema.Type<typeof PatchConfigSchema>

export const FixedOrPercentSchema = Schema.Struct({
  fixed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Specifies a fixed value.' }),
  ),
  percent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Specifies the relative value defined as a percentage, which will be multiplied by a reference value.',
    }),
  ),
}).annotate({
  description:
    'Message encapsulating a value that can be either absolute ("fixed") or relative ("percent") to a value.',
})

export type FixedOrPercent = Schema.Schema.Type<typeof FixedOrPercentSchema>

export const PatchRolloutSchema = Schema.Struct({
  disruptionBudget: Schema.optionalKey(
    FixedOrPercentSchema.annotate({
      description:
        'The maximum number (or percentage) of VMs per zone to disrupt at any given moment. The number of VMs calculated from multiplying the percentage by the total number of VMs in a zone is rounded up. During patching, a VM is considered disrupted from the time the agent is notified to begin until patching has completed. This disruption time includes the time to complete reboot and any post-patch steps. A VM contributes to the disruption budget if its patching operation fails either when applying the patches, running pre or post patch steps, or if it fails to respond with a success notification before timing out. VMs that are not running or do not have an active agent do not count toward this disruption budget. For zone-by-zone rollouts, if the disruption budget in a zone is exceeded, the patch job stops, because continuing to the next zone requires completion of the patch process in the previous zone. For example, if the disruption budget has a fixed value of `10`, and 8 VMs fail to patch in the current zone, the patch job continues to patch 2 VMs at a time until the zone is completed. When that zone is completed successfully, patching begins with 10 VMs at a time in the next zone. If 10 VMs in the next zone fail to patch, the patch job stops.',
    }),
  ),
  mode: Schema.optionalKey(
    Schema.Literals(['MODE_UNSPECIFIED', 'ZONE_BY_ZONE', 'CONCURRENT_ZONES']).annotate({
      description: 'Mode of the patch rollout.',
    }),
  ),
}).annotate({
  description:
    'Patch rollout configuration specifications. Contains details on the concurrency control when applying patch(es) to all targeted VMs.',
})

export type PatchRollout = Schema.Schema.Type<typeof PatchRolloutSchema>

export const ExecutePatchJobRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Description of the patch job. Length of the description is limited to 1024 characters.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Display name for this patch job. This does not have to be unique.',
    }),
  ),
  dryRun: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If this patch is a dry-run only, instances are contacted but will do nothing.',
    }),
  ),
  duration: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Duration of the patch job. After the duration ends, the patch job times out.',
    }),
  ),
  instanceFilter: Schema.optionalKey(
    PatchInstanceFilterSchema.annotate({
      description:
        'Required. Instances to patch, either explicitly or filtered by some criteria such as zone or labels.',
    }),
  ),
  patchConfig: Schema.optionalKey(
    PatchConfigSchema.annotate({
      description:
        'Patch configuration being applied. If omitted, instances are patched using the default configurations.',
    }),
  ),
  rollout: Schema.optionalKey(
    PatchRolloutSchema.annotate({ description: 'Rollout strategy of the patch job.' }),
  ),
}).annotate({
  description: 'A request message to initiate patching across Compute Engine instances.',
})

export type ExecutePatchJobRequest = Schema.Schema.Type<typeof ExecutePatchJobRequestSchema>

export const GoogleCloudOsconfigV1OSPolicyAssignmentOperationMetadataSchema = Schema.Struct({
  apiMethod: Schema.optionalKey(
    Schema.Literals(['API_METHOD_UNSPECIFIED', 'CREATE', 'UPDATE', 'DELETE']).annotate({
      description: 'The OS policy assignment API method.',
    }),
  ),
  osPolicyAssignment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Reference to the `OSPolicyAssignment` API resource. Format: `projects/{project_number}/locations/{location}/osPolicyAssignments/{os_policy_assignment_id@revision_id}`',
    }),
  ),
  rolloutStartTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Rollout start time' }),
  ),
  rolloutState: Schema.optionalKey(
    Schema.Literals([
      'ROLLOUT_STATE_UNSPECIFIED',
      'IN_PROGRESS',
      'CANCELLING',
      'CANCELLED',
      'SUCCEEDED',
    ]).annotate({ description: 'State of the rollout' }),
  ),
  rolloutUpdateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Rollout update time' }),
  ),
}).annotate({
  description:
    'OS policy assignment operation metadata provided by OS policy assignment API methods that return long running operations.',
})

export type GoogleCloudOsconfigV1OSPolicyAssignmentOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudOsconfigV1OSPolicyAssignmentOperationMetadataSchema
>

export const GuestPolicySchema = Schema.Struct({
  assignment: Schema.optionalKey(
    AssignmentSchema.annotate({
      description:
        'Required. Specifies the VM instances that are assigned to this policy. This allows you to target sets or groups of VM instances by different parameters such as labels, names, OS, or zones. If left empty, all VM instances underneath this policy are targeted. At the same level in the resource hierarchy (that is within a project), the service prevents the creation of multiple policies that conflict with each other. For more information, see how the service [handles assignment conflicts](/compute/docs/os-config-management/create-guest-policy#handle-conflicts).',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time this guest policy was created.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Description of the guest policy. Length of the description is limited to 1024 characters.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The etag for this guest policy. If this is provided on update, it must match the server's etag.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Unique name of the resource in this project using one of the following forms: `projects/{project_number}/guestPolicies/{guest_policy_id}`.',
    }),
  ),
  packageRepositories: Schema.optionalKey(
    Schema.Array(PackageRepositorySchema).annotate({
      description:
        'A list of package repositories to configure on the VM instance. This is done before any other configs are applied so they can use these repos. Package repositories are only configured if the corresponding package manager(s) are available.',
    }),
  ),
  packages: Schema.optionalKey(
    Schema.Array(PackageSchema).annotate({
      description: 'The software packages to be managed by this policy.',
    }),
  ),
  recipes: Schema.optionalKey(
    Schema.Array(SoftwareRecipeSchema).annotate({
      description: 'A list of Recipes to install on the VM instance.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Last time this guest policy was updated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'An OS Config resource representing a guest configuration policy. These policies represent the desired state for VM instance guest environments including packages to install or remove, package repository configurations, and software to install.',
})

export type GuestPolicy = Schema.Schema.Type<typeof GuestPolicySchema>

export const ListGuestPoliciesResponseSchema = Schema.Struct({
  guestPolicies: Schema.optionalKey(
    Schema.Array(GuestPolicySchema).annotate({ description: 'The list of GuestPolicies.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A pagination token that can be used to get the next page of guest policies.',
    }),
  ),
}).annotate({ description: 'A response message for listing guest policies.' })

export type ListGuestPoliciesResponse = Schema.Schema.Type<typeof ListGuestPoliciesResponseSchema>

export const OneTimeScheduleSchema = Schema.Struct({
  executeTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The desired patch job execution time.' }),
  ),
}).annotate({
  description:
    'Sets the time for a one time patch deployment. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
})

export type OneTimeSchedule = Schema.Schema.Type<typeof OneTimeScheduleSchema>

export const WeekDayOfMonthSchema = Schema.Struct({
  dayOfWeek: Schema.optionalKey(
    Schema.Literals([
      'DAY_OF_WEEK_UNSPECIFIED',
      'MONDAY',
      'TUESDAY',
      'WEDNESDAY',
      'THURSDAY',
      'FRIDAY',
      'SATURDAY',
      'SUNDAY',
    ]).annotate({ description: 'Required. A day of the week.' }),
  ),
  dayOffset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Represents the number of days before or after the given week day of month that the patch deployment is scheduled for. For example if `week_ordinal` and `day_of_week` values point to the second day of the month and this `day_offset` value is set to `3`, the patch deployment takes place three days after the second Tuesday of the month. If this value is negative, for example -5, the patches are deployed five days before before the second Tuesday of the month. Allowed values are in range [-30, 30].',
    }),
  ),
  weekOrdinal: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Required. Week number in a month. 1-4 indicates the 1st to 4th week of the month. -1 indicates the last week of the month.',
    }),
  ),
}).annotate({ description: 'Represents one week day in a month. An example is "the 4th Sunday".' })

export type WeekDayOfMonth = Schema.Schema.Type<typeof WeekDayOfMonthSchema>

export const MonthlyScheduleSchema = Schema.Struct({
  monthDay: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Required. One day of the month. 1-31 indicates the 1st to the 31st day. -1 indicates the last day of the month. Months without the target day will be skipped. For example, a schedule to run "every month on the 31st" will not run in February, April, June, etc.',
    }),
  ),
  weekDayOfMonth: Schema.optionalKey(
    WeekDayOfMonthSchema.annotate({ description: 'Required. Week day in a month.' }),
  ),
}).annotate({
  description:
    'Represents a monthly schedule. An example of a valid monthly schedule is "on the third Tuesday of the month" or "on the 15th of the month".',
})

export type MonthlySchedule = Schema.Schema.Type<typeof MonthlyScheduleSchema>

export const TimeOfDaySchema = Schema.Struct({
  hours: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
    }),
  ),
  minutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Minutes of hour of day. Must be from 0 to 59.',
    }),
  ),
  nanos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
    }),
  ),
  seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
    }),
  ),
}).annotate({
  description:
    'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
})

export type TimeOfDay = Schema.Schema.Type<typeof TimeOfDaySchema>

export const TimeZoneSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'IANA Time Zone Database time zone, e.g. "America/New_York".',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. IANA Time Zone Database version number, e.g. "2019a".',
    }),
  ),
}).annotate({
  description:
    'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
})

export type TimeZone = Schema.Schema.Type<typeof TimeZoneSchema>

export const WeeklyScheduleSchema = Schema.Struct({
  dayOfWeek: Schema.optionalKey(
    Schema.Literals([
      'DAY_OF_WEEK_UNSPECIFIED',
      'MONDAY',
      'TUESDAY',
      'WEDNESDAY',
      'THURSDAY',
      'FRIDAY',
      'SATURDAY',
      'SUNDAY',
    ]).annotate({ description: 'Required. Day of the week.' }),
  ),
}).annotate({ description: 'Represents a weekly schedule.' })

export type WeeklySchedule = Schema.Schema.Type<typeof WeeklyScheduleSchema>

export const RecurringScheduleSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The end time at which a recurring patch deployment schedule is no longer active.',
    }),
  ),
  frequency: Schema.optionalKey(
    Schema.Literals(['FREQUENCY_UNSPECIFIED', 'WEEKLY', 'MONTHLY', 'DAILY']).annotate({
      description: 'Required. The frequency unit of this recurring schedule.',
    }),
  ),
  lastExecuteTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the last patch job ran successfully.',
      readOnly: true,
    }),
  ),
  monthly: Schema.optionalKey(
    MonthlyScheduleSchema.annotate({ description: 'Required. Schedule with monthly executions.' }),
  ),
  nextExecuteTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the next patch job is scheduled to run.',
      readOnly: true,
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The time that the recurring schedule becomes effective. Defaults to `create_time` of the patch deployment.',
    }),
  ),
  timeOfDay: Schema.optionalKey(
    TimeOfDaySchema.annotate({
      description: 'Required. Time of the day to run a recurring deployment.',
    }),
  ),
  timeZone: Schema.optionalKey(
    TimeZoneSchema.annotate({
      description:
        'Required. Defines the time zone that `time_of_day` is relative to. The rules for daylight saving time are determined by the chosen time zone.',
    }),
  ),
  weekly: Schema.optionalKey(
    WeeklyScheduleSchema.annotate({ description: 'Required. Schedule with weekly executions.' }),
  ),
}).annotate({ description: 'Sets the time for recurring patch deployments.' })

export type RecurringSchedule = Schema.Schema.Type<typeof RecurringScheduleSchema>

export const PatchDeploymentSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Time the patch deployment was created. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Description of the patch deployment. Length of the description is limited to 1024 characters.',
    }),
  ),
  duration: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Duration of the patch. After the duration ends, the patch times out.',
    }),
  ),
  instanceFilter: Schema.optionalKey(
    PatchInstanceFilterSchema.annotate({ description: 'Required. VM instances to patch.' }),
  ),
  lastExecuteTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The last time a patch job was started by this deployment. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique name for the patch deployment resource in a project. The patch deployment name is in the form: `projects/{project_id}/patchDeployments/{patch_deployment_id}`. This field is ignored when you create a new patch deployment.',
    }),
  ),
  oneTimeSchedule: Schema.optionalKey(
    OneTimeScheduleSchema.annotate({ description: 'Required. Schedule a one-time execution.' }),
  ),
  patchConfig: Schema.optionalKey(
    PatchConfigSchema.annotate({ description: 'Optional. Patch configuration that is applied.' }),
  ),
  recurringSchedule: Schema.optionalKey(
    RecurringScheduleSchema.annotate({ description: 'Required. Schedule recurring executions.' }),
  ),
  rollout: Schema.optionalKey(
    PatchRolloutSchema.annotate({ description: 'Optional. Rollout strategy of the patch job.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'ACTIVE', 'PAUSED']).annotate({
      description: 'Output only. Current state of the patch deployment.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Time the patch deployment was last updated. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Patch deployments are configurations that individual patch jobs use to complete a patch. These configurations include instance filter, package repository settings, and a schedule. For more information about creating and managing patch deployments, see [Scheduling patch jobs](https://cloud.google.com/compute/docs/os-patch-management/schedule-patch-jobs).',
})

export type PatchDeployment = Schema.Schema.Type<typeof PatchDeploymentSchema>

export const ListPatchDeploymentsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A pagination token that can be used to get the next page of patch deployments.',
    }),
  ),
  patchDeployments: Schema.optionalKey(
    Schema.Array(PatchDeploymentSchema).annotate({ description: 'The list of patch deployments.' }),
  ),
}).annotate({ description: 'A response message for listing patch deployments.' })

export type ListPatchDeploymentsResponse = Schema.Schema.Type<
  typeof ListPatchDeploymentsResponseSchema
>

export const PatchJobInstanceDetailsSchema = Schema.Struct({
  attemptCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of times the agent that the agent attempts to apply the patch.',
    }),
  ),
  failureReason: Schema.optionalKey(
    Schema.String.annotate({ description: 'If the patch fails, this field provides the reason.' }),
  ),
  instanceSystemId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier for the instance. This identifier is defined by the server.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The instance name in the form `projects/*/zones/*/instances/*`',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'PATCH_STATE_UNSPECIFIED',
      'PENDING',
      'INACTIVE',
      'NOTIFIED',
      'STARTED',
      'DOWNLOADING_PATCHES',
      'APPLYING_PATCHES',
      'REBOOTING',
      'SUCCEEDED',
      'SUCCEEDED_REBOOT_REQUIRED',
      'FAILED',
      'ACKED',
      'TIMED_OUT',
      'RUNNING_PRE_PATCH_STEP',
      'RUNNING_POST_PATCH_STEP',
      'NO_AGENT_DETECTED',
    ]).annotate({ description: 'Current state of instance patch.' }),
  ),
}).annotate({
  description:
    'Patch details for a VM instance. For more information about reviewing VM instance details, see [Listing all VM instance details for a specific patch job](https://cloud.google.com/compute/docs/os-patch-management/manage-patch-jobs#list-instance-details).',
})

export type PatchJobInstanceDetails = Schema.Schema.Type<typeof PatchJobInstanceDetailsSchema>

export const ListPatchJobInstanceDetailsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A pagination token that can be used to get the next page of results.',
    }),
  ),
  patchJobInstanceDetails: Schema.optionalKey(
    Schema.Array(PatchJobInstanceDetailsSchema).annotate({
      description: 'A list of instance status.',
    }),
  ),
}).annotate({
  description: 'A response message for listing the instances details for a patch job.',
})

export type ListPatchJobInstanceDetailsResponse = Schema.Schema.Type<
  typeof ListPatchJobInstanceDetailsResponseSchema
>

export const PatchJobInstanceDetailsSummarySchema = Schema.Struct({
  ackedInstanceCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Number of instances that have acked and will start shortly.',
    }),
  ),
  applyingPatchesInstanceCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of instances that are applying patches.' }),
  ),
  downloadingPatchesInstanceCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of instances that are downloading patches.' }),
  ),
  failedInstanceCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of instances that failed.' }),
  ),
  inactiveInstanceCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of instances that are inactive.' }),
  ),
  noAgentDetectedInstanceCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Number of instances that do not appear to be running the agent. Check to ensure that the agent is installed, running, and able to communicate with the service.',
    }),
  ),
  notifiedInstanceCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of instances notified about patch job.' }),
  ),
  pendingInstanceCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of instances pending patch job.' }),
  ),
  postPatchStepInstanceCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Number of instances that are running the post-patch step.',
    }),
  ),
  prePatchStepInstanceCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Number of instances that are running the pre-patch step.',
    }),
  ),
  rebootingInstanceCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of instances rebooting.' }),
  ),
  startedInstanceCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of instances that have started.' }),
  ),
  succeededInstanceCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Number of instances that have completed successfully.',
    }),
  ),
  succeededRebootRequiredInstanceCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of instances that require reboot.' }),
  ),
  timedOutInstanceCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Number of instances that exceeded the time out while applying the patch.',
    }),
  ),
}).annotate({
  description:
    'A summary of the current patch state across all instances that this patch job affects. Contains counts of instances in different states. These states map to `InstancePatchState`. List patch job instance details to see the specific states of each instance.',
})

export type PatchJobInstanceDetailsSummary = Schema.Schema.Type<
  typeof PatchJobInstanceDetailsSummarySchema
>

export const PatchJobSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time this patch job was created.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Description of the patch job. Length of the description is limited to 1024 characters.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Display name for this patch job. This is not a unique identifier.',
    }),
  ),
  dryRun: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If this patch job is a dry run, the agent reports that it has finished without running any updates on the VM instance.',
    }),
  ),
  duration: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Duration of the patch job. After the duration ends, the patch job times out.',
    }),
  ),
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If this patch job failed, this message provides information about the failure.',
    }),
  ),
  instanceDetailsSummary: Schema.optionalKey(
    PatchJobInstanceDetailsSummarySchema.annotate({ description: 'Summary of instance details.' }),
  ),
  instanceFilter: Schema.optionalKey(
    PatchInstanceFilterSchema.annotate({ description: 'Instances to patch.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for this patch job in the form `projects/*/patchJobs/*`',
    }),
  ),
  patchConfig: Schema.optionalKey(
    PatchConfigSchema.annotate({ description: 'Patch configuration being applied.' }),
  ),
  patchDeployment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Name of the patch deployment that created this patch job.',
      readOnly: true,
    }),
  ),
  percentComplete: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Reflects the overall progress of the patch job in the range of 0.0 being no progress to 100.0 being complete.',
    }),
  ),
  rollout: Schema.optionalKey(
    PatchRolloutSchema.annotate({ description: 'Rollout strategy being applied.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'STARTED',
      'INSTANCE_LOOKUP',
      'PATCHING',
      'SUCCEEDED',
      'COMPLETED_WITH_ERRORS',
      'CANCELED',
      'TIMED_OUT',
    ]).annotate({ description: 'The current state of the PatchJob.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last time this patch job was updated.' }),
  ),
}).annotate({
  description:
    'A high level representation of a patch job that is either in progress or has completed. Instance details are not included in the job. To paginate through instance details, use `ListPatchJobInstanceDetails`. For more information about patch jobs, see [Creating patch jobs](https://cloud.google.com/compute/docs/os-patch-management/create-patch-job).',
})

export type PatchJob = Schema.Schema.Type<typeof PatchJobSchema>

export const ListPatchJobsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A pagination token that can be used to get the next page of results.',
    }),
  ),
  patchJobs: Schema.optionalKey(
    Schema.Array(PatchJobSchema).annotate({ description: 'The list of patch jobs.' }),
  ),
}).annotate({ description: 'A response message for listing patch jobs.' })

export type ListPatchJobsResponse = Schema.Schema.Type<typeof ListPatchJobsResponseSchema>

export const LookupEffectiveGuestPolicyRequestSchema = Schema.Struct({
  osArchitecture: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Architecture of OS running on the instance. The OS Config agent only provides this field for targeting if OS Inventory is enabled for that instance.',
    }),
  ),
  osShortName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Short name of the OS running on the instance. The OS Config agent only provides this field for targeting if OS Inventory is enabled for that instance.',
    }),
  ),
  osVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Version of the OS running on the instance. The OS Config agent only provides this field for targeting if OS Inventory is enabled for that VM instance.',
    }),
  ),
}).annotate({
  description: 'A request message for getting the effective guest policy assigned to the instance.',
})

export type LookupEffectiveGuestPolicyRequest = Schema.Schema.Type<
  typeof LookupEffectiveGuestPolicyRequestSchema
>

export const OSPolicyAssignmentOperationMetadataSchema = Schema.Struct({
  apiMethod: Schema.optionalKey(
    Schema.Literals(['API_METHOD_UNSPECIFIED', 'CREATE', 'UPDATE', 'DELETE']).annotate({
      description: 'The OS policy assignment API method.',
    }),
  ),
  osPolicyAssignment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Reference to the `OSPolicyAssignment` API resource. Format: `projects/{project_number}/locations/{location}/osPolicyAssignments/{os_policy_assignment_id@revision_id}`',
    }),
  ),
  rolloutStartTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Rollout start time' }),
  ),
  rolloutState: Schema.optionalKey(
    Schema.Literals([
      'ROLLOUT_STATE_UNSPECIFIED',
      'IN_PROGRESS',
      'CANCELLING',
      'CANCELLED',
      'SUCCEEDED',
    ]).annotate({ description: 'State of the rollout' }),
  ),
  rolloutUpdateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Rollout update time' }),
  ),
}).annotate({
  description:
    'OS policy assignment operation metadata provided by OS policy assignment API methods that return long running operations.',
})

export type OSPolicyAssignmentOperationMetadata = Schema.Schema.Type<
  typeof OSPolicyAssignmentOperationMetadataSchema
>

export const PausePatchDeploymentRequestSchema = Schema.Struct({}).annotate({
  description: 'A request message for pausing a patch deployment.',
})

export type PausePatchDeploymentRequest = Schema.Schema.Type<
  typeof PausePatchDeploymentRequestSchema
>

export const ResumePatchDeploymentRequestSchema = Schema.Struct({}).annotate({
  description: 'A request message for resuming a patch deployment.',
})

export type ResumePatchDeploymentRequest = Schema.Schema.Type<
  typeof ResumePatchDeploymentRequestSchema
>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const postV1betaInstanceLookupEffectiveGuestPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ instance: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LookupEffectiveGuestPolicyRequestSchema),
  response: Schema.toStandardSchemaV1(EffectiveGuestPolicySchema),
})

export const getV1betaNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PatchJobSchema),
})

export const deleteV1betaNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV1betaNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchDeploymentSchema),
  response: Schema.toStandardSchemaV1(PatchDeploymentSchema),
})

export const postV1betaNameCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CancelPatchJobRequestSchema),
  response: Schema.toStandardSchemaV1(PatchJobSchema),
})

export const postV1betaNamePauseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PausePatchDeploymentRequestSchema),
  response: Schema.toStandardSchemaV1(PatchDeploymentSchema),
})

export const postV1betaNameResumeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ResumePatchDeploymentRequestSchema),
  response: Schema.toStandardSchemaV1(PatchDeploymentSchema),
})

export const getV1betaParentGuestPoliciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListGuestPoliciesResponseSchema),
})

export const postV1betaParentGuestPoliciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      guestPolicyId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GuestPolicySchema),
  response: Schema.toStandardSchemaV1(GuestPolicySchema),
})

export const getV1betaParentInstanceDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListPatchJobInstanceDetailsResponseSchema),
})

export const getV1betaParentPatchDeploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListPatchDeploymentsResponseSchema),
})

export const postV1betaParentPatchDeploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      patchDeploymentId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchDeploymentSchema),
  response: Schema.toStandardSchemaV1(PatchDeploymentSchema),
})

export const getV1betaParentPatchJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListPatchJobsResponseSchema),
})

export const postV1betaParentPatchJobsExecuteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ExecutePatchJobRequestSchema),
  response: Schema.toStandardSchemaV1(PatchJobSchema),
})
