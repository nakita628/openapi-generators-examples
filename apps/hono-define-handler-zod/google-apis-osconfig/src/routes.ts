import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AptRepositorySchema = z
  .object({
    archiveType: z
      .enum(['ARCHIVE_TYPE_UNSPECIFIED', 'DEB', 'DEB_SRC'])
      .meta({
        description: 'Type of archive files in this repository. The default behavior is DEB.',
      })
      .exactOptional(),
    components: z
      .array(z.string())
      .meta({
        description:
          'Required. List of components for this repository. Must contain at least one item.',
      })
      .exactOptional(),
    distribution: z
      .string()
      .meta({ description: 'Required. Distribution of this repository.' })
      .exactOptional(),
    gpgKey: z
      .string()
      .meta({
        description:
          'URI of the key file for this repository. The agent maintains a keyring at `/etc/apt/trusted.gpg.d/osconfig_agent_managed.gpg` containing all the keys in any applied guest policy.',
      })
      .exactOptional(),
    uri: z.string().meta({ description: 'Required. URI for this repository.' }).exactOptional(),
  })
  .meta({
    description:
      'Represents a single Apt package repository. This repository is added to a repo file that is stored at `/etc/apt/sources.list.d/google_osconfig.list`.',
  })

export type AptRepository = z.infer<typeof AptRepositorySchema>

export const AptSettingsSchema = z
  .object({
    excludes: z
      .array(z.string())
      .meta({
        description: 'List of packages to exclude from update. These packages will be excluded',
      })
      .exactOptional(),
    exclusivePackages: z
      .array(z.string())
      .meta({
        description:
          'An exclusive list of packages to be updated. These are the only packages that will be updated. If these packages are not installed, they will be ignored. This field cannot be specified with any other patch configuration fields.',
      })
      .exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'DIST', 'UPGRADE'])
      .meta({
        description:
          'By changing the type to DIST, the patching is performed using `apt-get dist-upgrade` instead.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Apt patching is completed by executing `apt-get update && apt-get upgrade`. Additional options can be set to control how this is executed.',
  })

export type AptSettings = z.infer<typeof AptSettingsSchema>

export const AssignmentGroupLabelSchema = z
  .object({
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Google Compute Engine instance labels that must be present for an instance to be included in this assignment group.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a group of VM intances that can be identified as having all these labels, for example "env=prod and app=web".',
  })

export type AssignmentGroupLabel = z.infer<typeof AssignmentGroupLabelSchema>

export const AssignmentOsTypeSchema = z
  .object({
    osArchitecture: z
      .string()
      .meta({
        description:
          'Targets VM instances with OS Inventory enabled and having the following OS architecture.',
      })
      .exactOptional(),
    osShortName: z
      .string()
      .meta({
        description:
          'Targets VM instances with OS Inventory enabled and having the following OS short name, for example "debian" or "windows".',
      })
      .exactOptional(),
    osVersion: z
      .string()
      .meta({
        description:
          'Targets VM instances with OS Inventory enabled and having the following following OS version.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Defines the criteria for selecting VM Instances by OS type.' })

export type AssignmentOsType = z.infer<typeof AssignmentOsTypeSchema>

export const AssignmentSchema = z
  .object({
    groupLabels: z
      .array(AssignmentGroupLabelSchema)
      .meta({
        description:
          'Targets instances matching at least one of these label sets. This allows an assignment to target disparate groups, for example "env=prod or env=staging".',
      })
      .exactOptional(),
    instanceNamePrefixes: z
      .array(z.string())
      .meta({
        description:
          'Targets VM instances whose name starts with one of these prefixes. Like labels, this is another way to group VM instances when targeting configs, for example prefix="prod-". Only supported for project-level policies.',
      })
      .exactOptional(),
    instances: z
      .array(z.string())
      .meta({
        description:
          'Targets any of the instances specified. Instances are specified by their URI in the form `zones/[ZONE]/instances/[INSTANCE_NAME]`. Instance targeting is uncommon and is supported to facilitate the management of changes by the instance or to target specific VM instances for development and testing. Only supported for project-level policies and must reference instances within this project.',
      })
      .exactOptional(),
    osTypes: z
      .array(AssignmentOsTypeSchema)
      .meta({
        description:
          'Targets VM instances matching at least one of the following OS types. VM instances must match all supplied criteria for a given OsType to be included.',
      })
      .exactOptional(),
    zones: z
      .array(z.string())
      .meta({
        description:
          'Targets instances in any of these zones. Leave empty to target instances in any zone. Zonal targeting is uncommon and is supported to facilitate the management of changes by zone.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An assignment represents the group or groups of VM instances that the policy applies to. If an assignment is empty, it applies to all VM instances. Otherwise, the targeted VM instances must meet all the criteria specified. So if both labels and zones are specified, the policy applies to VM instances with those labels and in those zones.',
  })

export type Assignment = z.infer<typeof AssignmentSchema>

export const CancelPatchJobRequestSchema = z
  .object({})
  .meta({ description: 'Message for canceling a patch job.' })

export type CancelPatchJobRequest = z.infer<typeof CancelPatchJobRequestSchema>

export const GooRepositorySchema = z
  .object({
    name: z.string().meta({ description: 'Required. The name of the repository.' }).exactOptional(),
    url: z.string().meta({ description: 'Required. The url of the repository.' }).exactOptional(),
  })
  .meta({
    description:
      'Represents a Goo package repository. These is added to a repo file that is stored at C:/ProgramData/GooGet/repos/google_osconfig.repo.',
  })

export type GooRepository = z.infer<typeof GooRepositorySchema>

export const YumRepositorySchema = z
  .object({
    baseUrl: z
      .string()
      .meta({ description: 'Required. The location of the repository directory.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The display name of the repository.' })
      .exactOptional(),
    gpgKeys: z.array(z.string()).meta({ description: 'URIs of GPG keys.' }).exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Required. A one word, unique name for this repository. This is the `repo id` in the Yum config file and also the `display_name` if `display_name` is omitted. This id is also used as the unique identifier when checking for guest policy conflicts.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a single Yum package repository. This repository is added to a repo file that is stored at `/etc/yum.repos.d/google_osconfig.repo`.',
  })

export type YumRepository = z.infer<typeof YumRepositorySchema>

export const ZypperRepositorySchema = z
  .object({
    baseUrl: z
      .string()
      .meta({ description: 'Required. The location of the repository directory.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The display name of the repository.' })
      .exactOptional(),
    gpgKeys: z.array(z.string()).meta({ description: 'URIs of GPG keys.' }).exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Required. A one word, unique name for this repository. This is the `repo id` in the zypper config file and also the `display_name` if `display_name` is omitted. This id is also used as the unique identifier when checking for guest policy conflicts.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a single Zypper package repository. This repository is added to a repo file that is stored at `/etc/zypp/repos.d/google_osconfig.repo`.',
  })

export type ZypperRepository = z.infer<typeof ZypperRepositorySchema>

export const PackageRepositorySchema = z
  .object({
    apt: AptRepositorySchema.meta({ description: 'An Apt Repository.' }).exactOptional(),
    goo: GooRepositorySchema.meta({ description: 'A Goo Repository.' }).exactOptional(),
    yum: YumRepositorySchema.meta({ description: 'A Yum Repository.' }).exactOptional(),
    zypper: ZypperRepositorySchema.meta({ description: 'A Zypper Repository.' }).exactOptional(),
  })
  .meta({ description: 'A package repository.' })

export type PackageRepository = z.infer<typeof PackageRepositorySchema>

export const EffectiveGuestPolicySourcedPackageRepositorySchema = z
  .object({
    packageRepository: PackageRepositorySchema.meta({
      description: 'A software package repository to configure on the VM instance.',
    }).exactOptional(),
    source: z
      .string()
      .meta({ description: 'Name of the guest policy providing this config.' })
      .exactOptional(),
  })
  .meta({ description: 'A guest policy package repository including its source.' })

export type EffectiveGuestPolicySourcedPackageRepository = z.infer<
  typeof EffectiveGuestPolicySourcedPackageRepositorySchema
>

export const PackageSchema = z
  .object({
    desiredState: z
      .enum(['DESIRED_STATE_UNSPECIFIED', 'INSTALLED', 'UPDATED', 'REMOVED'])
      .meta({
        description:
          'The desired_state the agent should maintain for this package. The default is to ensure the package is installed.',
      })
      .exactOptional(),
    manager: z
      .enum(['MANAGER_UNSPECIFIED', 'ANY', 'APT', 'YUM', 'ZYPPER', 'GOO'])
      .meta({
        description:
          'Type of package manager that can be used to install this package. If a system does not have the package manager, the package is not installed or removed no error message is returned. By default, or if you specify `ANY`, the agent attempts to install and remove this package using the default package manager. This is useful when creating a policy that applies to different types of systems. The default behavior is ANY.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. The name of the package. A package is uniquely identified for conflict validation by checking the package name and the manager(s) that the package targets.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Package is a reference to the software package to be installed or removed. The agent on the VM instance uses the system package manager to apply the config. These are the commands that the agent uses to install or remove packages. Apt install: `apt-get update && apt-get -y install package1 package2 package3` remove: `apt-get -y remove package1 package2 package3` Yum install: `yum -y install package1 package2 package3` remove: `yum -y remove package1 package2 package3` Zypper install: `zypper install package1 package2 package3` remove: `zypper rm package1 package2` Googet install: `googet -noconfirm install package1 package2 package3` remove: `googet -noconfirm remove package1 package2 package3`',
  })

export type Package = z.infer<typeof PackageSchema>

export const EffectiveGuestPolicySourcedPackageSchema = z
  .object({
    package: PackageSchema.meta({
      description: 'A software package to configure on the VM instance.',
    }).exactOptional(),
    source: z
      .string()
      .meta({ description: 'Name of the guest policy providing this config.' })
      .exactOptional(),
  })
  .meta({ description: 'A guest policy package including its source.' })

export type EffectiveGuestPolicySourcedPackage = z.infer<
  typeof EffectiveGuestPolicySourcedPackageSchema
>

export const SoftwareRecipeArtifactGcsSchema = z
  .object({
    bucket: z
      .string()
      .meta({
        description:
          'Bucket of the Google Cloud Storage object. Given an example URL: `https://storage.googleapis.com/my-bucket/foo/bar#1234567` this value would be `my-bucket`.',
      })
      .exactOptional(),
    generation: z
      .string()
      .meta({
        description:
          'Must be provided if allow_insecure is false. Generation number of the Google Cloud Storage object. `https://storage.googleapis.com/my-bucket/foo/bar#1234567` this value would be `1234567`.',
      })
      .exactOptional(),
    object: z
      .string()
      .meta({
        description:
          'Name of the Google Cloud Storage object. As specified [here] (https://cloud.google.com/storage/docs/naming#objectnames) Given an example URL: `https://storage.googleapis.com/my-bucket/foo/bar#1234567` this value would be `foo/bar`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies an artifact available as a Google Cloud Storage object.' })

export type SoftwareRecipeArtifactGcs = z.infer<typeof SoftwareRecipeArtifactGcsSchema>

export const SoftwareRecipeArtifactRemoteSchema = z
  .object({
    checksum: z
      .string()
      .meta({
        description:
          "Must be provided if `allow_insecure` is `false`. SHA256 checksum in hex format, to compare to the checksum of the artifact. If the checksum is not empty and it doesn't match the artifact then the recipe installation fails before running any of the steps.",
      })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'URI from which to fetch the object. It should contain both the protocol and path following the format {protocol}://{location}.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies an artifact available via some URI.' })

export type SoftwareRecipeArtifactRemote = z.infer<typeof SoftwareRecipeArtifactRemoteSchema>

export const SoftwareRecipeArtifactSchema = z
  .object({
    allowInsecure: z
      .boolean()
      .meta({
        description:
          'Defaults to false. When false, recipes are subject to validations based on the artifact type: Remote: A checksum must be specified, and only protocols with transport-layer security are permitted. GCS: An object generation number must be specified.',
      })
      .exactOptional(),
    gcs: SoftwareRecipeArtifactGcsSchema.meta({
      description: 'A Google Cloud Storage artifact.',
    }).exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Required. Id of the artifact, which the installation and update steps of this recipe can reference. Artifacts in a recipe cannot have the same id.',
      })
      .exactOptional(),
    remote: SoftwareRecipeArtifactRemoteSchema.meta({
      description: 'A generic remote artifact.',
    }).exactOptional(),
  })
  .meta({ description: 'Specifies a resource to be used in the recipe.' })

export type SoftwareRecipeArtifact = z.infer<typeof SoftwareRecipeArtifactSchema>

export const SoftwareRecipeStepExtractArchiveSchema = z
  .object({
    artifactId: z
      .string()
      .meta({ description: 'Required. The id of the relevant artifact in the recipe.' })
      .exactOptional(),
    destination: z
      .string()
      .meta({
        description:
          'Directory to extract archive to. Defaults to `/` on Linux or `C:\\` on Windows.',
      })
      .exactOptional(),
    type: z
      .enum([
        'ARCHIVE_TYPE_UNSPECIFIED',
        'TAR',
        'TAR_GZIP',
        'TAR_BZIP',
        'TAR_LZMA',
        'TAR_XZ',
        'ZIP',
      ])
      .meta({ description: 'Required. The type of the archive to extract.' })
      .exactOptional(),
  })
  .meta({ description: 'Extracts an archive of the type specified in the specified directory.' })

export type SoftwareRecipeStepExtractArchive = z.infer<
  typeof SoftwareRecipeStepExtractArchiveSchema
>

export const SoftwareRecipeStepInstallDpkgSchema = z
  .object({
    artifactId: z
      .string()
      .meta({ description: 'Required. The id of the relevant artifact in the recipe.' })
      .exactOptional(),
  })
  .meta({ description: 'Installs a deb via dpkg.' })

export type SoftwareRecipeStepInstallDpkg = z.infer<typeof SoftwareRecipeStepInstallDpkgSchema>

export const SoftwareRecipeStepCopyFileSchema = z
  .object({
    artifactId: z
      .string()
      .meta({ description: 'Required. The id of the relevant artifact in the recipe.' })
      .exactOptional(),
    destination: z
      .string()
      .meta({ description: 'Required. The absolute path on the instance to put the file.' })
      .exactOptional(),
    overwrite: z
      .boolean()
      .meta({
        description:
          'Whether to allow this step to overwrite existing files. If this is false and the file already exists the file is not overwritten and the step is considered a success. Defaults to false.',
      })
      .exactOptional(),
    permissions: z
      .string()
      .meta({
        description:
          'Consists of three octal digits which represent, in order, the permissions of the owner, group, and other users for the file (similarly to the numeric mode used in the linux chmod utility). Each digit represents a three bit number with the 4 bit corresponding to the read permissions, the 2 bit corresponds to the write bit, and the one bit corresponds to the execute permission. Default behavior is 755. Below are some examples of permissions and their associated values: read, write, and execute: 7 read and execute: 5 read and write: 6 read only: 4',
      })
      .exactOptional(),
  })
  .meta({ description: 'Copies the artifact to the specified path on the instance.' })

export type SoftwareRecipeStepCopyFile = z.infer<typeof SoftwareRecipeStepCopyFileSchema>

export const SoftwareRecipeStepExecFileSchema = z
  .object({
    allowedExitCodes: z
      .array(z.int32())
      .meta({
        description:
          'Defaults to [0]. A list of possible return values that the program can return to indicate a success.',
      })
      .exactOptional(),
    args: z
      .array(z.string())
      .meta({ description: 'Arguments to be passed to the provided executable.' })
      .exactOptional(),
    artifactId: z
      .string()
      .meta({ description: 'The id of the relevant artifact in the recipe.' })
      .exactOptional(),
    localPath: z
      .string()
      .meta({ description: 'The absolute path of the file on the local filesystem.' })
      .exactOptional(),
  })
  .meta({ description: 'Executes an artifact or local file.' })

export type SoftwareRecipeStepExecFile = z.infer<typeof SoftwareRecipeStepExecFileSchema>

export const SoftwareRecipeStepInstallMsiSchema = z
  .object({
    allowedExitCodes: z
      .array(z.int32())
      .meta({
        description:
          'Return codes that indicate that the software installed or updated successfully. Behaviour defaults to [0]',
      })
      .exactOptional(),
    artifactId: z
      .string()
      .meta({ description: 'Required. The id of the relevant artifact in the recipe.' })
      .exactOptional(),
    flags: z
      .array(z.string())
      .meta({
        description:
          'The flags to use when installing the MSI defaults to ["/i"] (i.e. the install flag).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Installs an MSI file.' })

export type SoftwareRecipeStepInstallMsi = z.infer<typeof SoftwareRecipeStepInstallMsiSchema>

export const SoftwareRecipeStepInstallRpmSchema = z
  .object({
    artifactId: z
      .string()
      .meta({ description: 'Required. The id of the relevant artifact in the recipe.' })
      .exactOptional(),
  })
  .meta({ description: 'Installs an rpm file via the rpm utility.' })

export type SoftwareRecipeStepInstallRpm = z.infer<typeof SoftwareRecipeStepInstallRpmSchema>

export const SoftwareRecipeStepRunScriptSchema = z
  .object({
    allowedExitCodes: z
      .array(z.int32())
      .meta({
        description:
          'Return codes that indicate that the software installed or updated successfully. Behaviour defaults to [0]',
      })
      .exactOptional(),
    interpreter: z
      .enum(['INTERPRETER_UNSPECIFIED', 'SHELL', 'POWERSHELL'])
      .meta({
        description:
          'The script interpreter to use to run the script. If no interpreter is specified the script is executed directly, which likely only succeed for scripts with [shebang lines](https://en.wikipedia.org/wiki/Shebang_\\(Unix\\)).',
      })
      .exactOptional(),
    script: z
      .string()
      .meta({ description: 'Required. The shell script to be executed.' })
      .exactOptional(),
  })
  .meta({ description: 'Runs a script through an interpreter.' })

export type SoftwareRecipeStepRunScript = z.infer<typeof SoftwareRecipeStepRunScriptSchema>

export const SoftwareRecipeStepSchema = z
  .object({
    archiveExtraction: SoftwareRecipeStepExtractArchiveSchema.meta({
      description: 'Extracts an archive into the specified directory.',
    }).exactOptional(),
    dpkgInstallation: SoftwareRecipeStepInstallDpkgSchema.meta({
      description: 'Installs a deb file via dpkg.',
    }).exactOptional(),
    fileCopy: SoftwareRecipeStepCopyFileSchema.meta({
      description: 'Copies a file onto the instance.',
    }).exactOptional(),
    fileExec: SoftwareRecipeStepExecFileSchema.meta({
      description: 'Executes an artifact or local file.',
    }).exactOptional(),
    msiInstallation: SoftwareRecipeStepInstallMsiSchema.meta({
      description: 'Installs an MSI file.',
    }).exactOptional(),
    rpmInstallation: SoftwareRecipeStepInstallRpmSchema.meta({
      description: 'Installs an rpm file via the rpm utility.',
    }).exactOptional(),
    scriptRun: SoftwareRecipeStepRunScriptSchema.meta({
      description: 'Runs commands in a shell.',
    }).exactOptional(),
  })
  .meta({ description: 'An action that can be taken as part of installing or updating a recipe.' })

export type SoftwareRecipeStep = z.infer<typeof SoftwareRecipeStepSchema>

export const SoftwareRecipeSchema = z
  .object({
    artifacts: z
      .array(SoftwareRecipeArtifactSchema)
      .meta({ description: 'Resources available to be used in the steps in the recipe.' })
      .exactOptional(),
    desiredState: z
      .enum(['DESIRED_STATE_UNSPECIFIED', 'INSTALLED', 'UPDATED', 'REMOVED'])
      .meta({
        description:
          "Default is INSTALLED. The desired state the agent should maintain for this recipe. INSTALLED: The software recipe is installed on the instance but won't be updated to new versions. UPDATED: The software recipe is installed on the instance. The recipe is updated to a higher version, if a higher version of the recipe is assigned to this instance. REMOVE: Remove is unsupported for software recipes and attempts to create or update a recipe to the REMOVE state is rejected.",
      })
      .exactOptional(),
    installSteps: z
      .array(SoftwareRecipeStepSchema)
      .meta({
        description:
          'Actions to be taken for installing this recipe. On failure it stops executing steps and does not attempt another installation. Any steps taken (including partially completed steps) are not rolled back.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. Unique identifier for the recipe. Only one recipe with a given name is installed on an instance. Names are also used to identify resources which helps to determine whether guest policies have conflicts. This means that requests to create multiple recipes with the same name and version are rejected since they could potentially have conflicting assignments.',
      })
      .exactOptional(),
    updateSteps: z
      .array(SoftwareRecipeStepSchema)
      .meta({
        description:
          'Actions to be taken for updating this recipe. On failure it stops executing steps and does not attempt another update for this recipe. Any steps taken (including partially completed steps) are not rolled back.',
      })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description:
          'The version of this software recipe. Version can be up to 4 period separated numbers (e.g. 12.34.56.78).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A software recipe is a set of instructions for installing and configuring a piece of software. It consists of a set of artifacts that are downloaded, and a set of steps that install, configure, and/or update the software. Recipes support installing and updating software from artifacts in the following formats: Zip archive, Tar archive, Windows MSI, Debian package, and RPM package. Additionally, recipes support executing a script (either defined in a file or directly in this api) in bash, sh, cmd, and powershell. Updating a software recipe If a recipe is assigned to an instance and there is a recipe with the same name but a lower version already installed and the assigned state of the recipe is `UPDATED`, then the recipe is updated to the new version. Script Working Directories Each script or execution step is run in its own temporary directory which is deleted after completing the step.',
  })

export type SoftwareRecipe = z.infer<typeof SoftwareRecipeSchema>

export const EffectiveGuestPolicySourcedSoftwareRecipeSchema = z
  .object({
    softwareRecipe: SoftwareRecipeSchema.meta({
      description: 'A software recipe to configure on the VM instance.',
    }).exactOptional(),
    source: z
      .string()
      .meta({ description: 'Name of the guest policy providing this config.' })
      .exactOptional(),
  })
  .meta({ description: 'A guest policy recipe including its source.' })

export type EffectiveGuestPolicySourcedSoftwareRecipe = z.infer<
  typeof EffectiveGuestPolicySourcedSoftwareRecipeSchema
>

export const EffectiveGuestPolicySchema = z
  .object({
    packageRepositories: z
      .array(EffectiveGuestPolicySourcedPackageRepositorySchema)
      .meta({
        description: 'List of package repository configurations assigned to the VM instance.',
      })
      .exactOptional(),
    packages: z
      .array(EffectiveGuestPolicySourcedPackageSchema)
      .meta({ description: 'List of package configurations assigned to the VM instance.' })
      .exactOptional(),
    softwareRecipes: z
      .array(EffectiveGuestPolicySourcedSoftwareRecipeSchema)
      .meta({ description: 'List of recipes assigned to the VM instance.' })
      .exactOptional(),
  })
  .meta({ description: 'The effective guest policy that applies to a VM instance.' })

export type EffectiveGuestPolicy = z.infer<typeof EffectiveGuestPolicySchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const GcsObjectSchema = z
  .object({
    bucket: z
      .string()
      .meta({ description: 'Required. Bucket of the Google Cloud Storage object.' })
      .exactOptional(),
    generationNumber: z
      .string()
      .meta({
        description:
          'Required. Generation number of the Google Cloud Storage object. This is used to ensure that the ExecStep specified by this PatchJob does not change.',
      })
      .exactOptional(),
    object: z
      .string()
      .meta({ description: 'Required. Name of the Google Cloud Storage object.' })
      .exactOptional(),
  })
  .meta({ description: 'Google Cloud Storage object representation.' })

export type GcsObject = z.infer<typeof GcsObjectSchema>

export const ExecStepConfigSchema = z
  .object({
    allowedSuccessCodes: z
      .array(z.int32())
      .meta({
        description:
          'Defaults to [0]. A list of possible return values that the execution can return to indicate a success.',
      })
      .exactOptional(),
    gcsObject: GcsObjectSchema.meta({
      description: 'A Google Cloud Storage object containing the executable.',
    }).exactOptional(),
    interpreter: z
      .enum(['INTERPRETER_UNSPECIFIED', 'NONE', 'SHELL', 'POWERSHELL'])
      .meta({
        description:
          'The script interpreter to use to run the script. If no interpreter is specified the script will be executed directly, which will likely only succeed for scripts with [shebang lines] (https://en.wikipedia.org/wiki/Shebang_\\(Unix\\)).',
      })
      .exactOptional(),
    localPath: z
      .string()
      .meta({ description: 'An absolute path to the executable on the VM.' })
      .exactOptional(),
  })
  .meta({ description: 'Common configurations for an ExecStep.' })

export type ExecStepConfig = z.infer<typeof ExecStepConfigSchema>

export const ExecStepSchema = z
  .object({
    linuxExecStepConfig: ExecStepConfigSchema.meta({
      description: 'The ExecStepConfig for all Linux VMs targeted by the PatchJob.',
    }).exactOptional(),
    windowsExecStepConfig: ExecStepConfigSchema.meta({
      description: 'The ExecStepConfig for all Windows VMs targeted by the PatchJob.',
    }).exactOptional(),
  })
  .meta({ description: 'A step that runs an executable for a PatchJob.' })

export type ExecStep = z.infer<typeof ExecStepSchema>

export const PatchInstanceFilterGroupLabelSchema = z
  .object({
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Compute Engine instance labels that must be present for a VM instance to be targeted by this filter.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a group of VMs that can be identified as having all these labels, for example "env=prod and app=web".',
  })

export type PatchInstanceFilterGroupLabel = z.infer<typeof PatchInstanceFilterGroupLabelSchema>

export const PatchInstanceFilterSchema = z
  .object({
    all: z
      .boolean()
      .meta({
        description:
          'Target all VM instances in the project. If true, no other criteria is permitted.',
      })
      .exactOptional(),
    groupLabels: z
      .array(PatchInstanceFilterGroupLabelSchema)
      .meta({
        description:
          'Targets VM instances matching at least one of these label sets. This allows targeting of disparate groups, for example "env=prod or env=staging".',
      })
      .exactOptional(),
    instanceNamePrefixes: z
      .array(z.string())
      .meta({
        description:
          'Targets VMs whose name starts with one of these prefixes. Similar to labels, this is another way to group VMs when targeting configs, for example prefix="prod-".',
      })
      .exactOptional(),
    instances: z
      .array(z.string())
      .meta({
        description:
          'Targets any of the VM instances specified. Instances are specified by their URI in the form `zones/[ZONE]/instances/[INSTANCE_NAME]`, `projects/[PROJECT_ID]/zones/[ZONE]/instances/[INSTANCE_NAME]`, or `https://www.googleapis.com/compute/v1/projects/[PROJECT_ID]/zones/[ZONE]/instances/[INSTANCE_NAME]`',
      })
      .exactOptional(),
    zones: z
      .array(z.string())
      .meta({
        description:
          'Targets VM instances in ANY of these zones. Leave empty to target VM instances in any zone.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A filter to target VM instances for patching. The targeted VMs must meet all criteria specified. So if both labels and zones are specified, the patch job targets only VMs with those labels and in those zones.',
  })

export type PatchInstanceFilter = z.infer<typeof PatchInstanceFilterSchema>

export const GooSettingsSchema = z
  .object({})
  .meta({ description: 'Googet patching is performed by running `googet update`.' })

export type GooSettings = z.infer<typeof GooSettingsSchema>

export const WindowsUpdateSettingsSchema = z
  .object({
    classifications: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          'Only apply updates of these windows update classifications. If empty, all updates are applied.',
      })
      .exactOptional(),
    excludes: z
      .array(z.string())
      .meta({ description: 'List of KBs to exclude from update.' })
      .exactOptional(),
    exclusivePatches: z
      .array(z.string())
      .meta({
        description:
          'An exclusive list of kbs to be updated. These are the only patches that will be updated. This field must not be used with other patch configurations.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Windows patching is performed using the Windows Update Agent.' })

export type WindowsUpdateSettings = z.infer<typeof WindowsUpdateSettingsSchema>

export const YumSettingsSchema = z
  .object({
    excludes: z
      .array(z.string())
      .meta({
        description:
          'List of packages to exclude from update. These packages are excluded by using the yum `--exclude` flag.',
      })
      .exactOptional(),
    exclusivePackages: z
      .array(z.string())
      .meta({
        description:
          'An exclusive list of packages to be updated. These are the only packages that will be updated. If these packages are not installed, they will be ignored. This field must not be specified with any other patch configuration fields.',
      })
      .exactOptional(),
    minimal: z
      .boolean()
      .meta({ description: 'Will cause patch to run `yum update-minimal` instead.' })
      .exactOptional(),
    security: z
      .boolean()
      .meta({
        description: 'Adds the `--security` flag to `yum update`. Not supported on all platforms.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Yum patching is performed by executing `yum update`. Additional options can be set to control how this is executed. Note that not all settings are supported on all platforms.',
  })

export type YumSettings = z.infer<typeof YumSettingsSchema>

export const ZypperSettingsSchema = z
  .object({
    categories: z
      .array(z.string())
      .meta({
        description:
          'Install only patches with these categories. Common categories include security, recommended, and feature.',
      })
      .exactOptional(),
    excludes: z
      .array(z.string())
      .meta({ description: 'List of patches to exclude from update.' })
      .exactOptional(),
    exclusivePatches: z
      .array(z.string())
      .meta({
        description:
          "An exclusive list of patches to be updated. These are the only patches that will be installed using 'zypper patch patch:' command. This field must not be used with any other patch configuration fields.",
      })
      .exactOptional(),
    severities: z
      .array(z.string())
      .meta({
        description:
          'Install only patches with these severities. Common severities include critical, important, moderate, and low.',
      })
      .exactOptional(),
    withOptional: z
      .boolean()
      .meta({ description: 'Adds the `--with-optional` flag to `zypper patch`.' })
      .exactOptional(),
    withUpdate: z
      .boolean()
      .meta({ description: 'Adds the `--with-update` flag, to `zypper patch`.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Zypper patching is performed by running `zypper patch`. See also https://en.opensuse.org/SDB:Zypper_manual.',
  })

export type ZypperSettings = z.infer<typeof ZypperSettingsSchema>

export const PatchConfigSchema = z
  .object({
    apt: AptSettingsSchema.meta({
      description:
        'Apt update settings. Use this setting to override the default `apt` patch rules.',
    }).exactOptional(),
    goo: GooSettingsSchema.meta({
      description:
        'Goo update settings. Use this setting to override the default `goo` patch rules.',
    }).exactOptional(),
    migInstancesAllowed: z
      .boolean()
      .meta({ description: 'Allows the patch job to run on Managed instance groups (MIGs).' })
      .exactOptional(),
    postStep: ExecStepSchema.meta({
      description: 'The `ExecStep` to run after the patch update.',
    }).exactOptional(),
    preStep: ExecStepSchema.meta({
      description: 'The `ExecStep` to run before the patch update.',
    }).exactOptional(),
    rebootConfig: z
      .enum(['REBOOT_CONFIG_UNSPECIFIED', 'DEFAULT', 'ALWAYS', 'NEVER'])
      .meta({ description: 'Post-patch reboot settings.' })
      .exactOptional(),
    windowsUpdate: WindowsUpdateSettingsSchema.meta({
      description: 'Windows update settings. Use this override the default windows patch rules.',
    }).exactOptional(),
    yum: YumSettingsSchema.meta({
      description:
        'Yum update settings. Use this setting to override the default `yum` patch rules.',
    }).exactOptional(),
    zypper: ZypperSettingsSchema.meta({
      description:
        'Zypper update settings. Use this setting to override the default `zypper` patch rules.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Patch configuration specifications. Contains details on how to apply the patch(es) to a VM instance.',
  })

export type PatchConfig = z.infer<typeof PatchConfigSchema>

export const FixedOrPercentSchema = z
  .object({
    fixed: z.int32().meta({ description: 'Specifies a fixed value.' }).exactOptional(),
    percent: z
      .int32()
      .meta({
        description:
          'Specifies the relative value defined as a percentage, which will be multiplied by a reference value.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Message encapsulating a value that can be either absolute ("fixed") or relative ("percent") to a value.',
  })

export type FixedOrPercent = z.infer<typeof FixedOrPercentSchema>

export const PatchRolloutSchema = z
  .object({
    disruptionBudget: FixedOrPercentSchema.meta({
      description:
        'The maximum number (or percentage) of VMs per zone to disrupt at any given moment. The number of VMs calculated from multiplying the percentage by the total number of VMs in a zone is rounded up. During patching, a VM is considered disrupted from the time the agent is notified to begin until patching has completed. This disruption time includes the time to complete reboot and any post-patch steps. A VM contributes to the disruption budget if its patching operation fails either when applying the patches, running pre or post patch steps, or if it fails to respond with a success notification before timing out. VMs that are not running or do not have an active agent do not count toward this disruption budget. For zone-by-zone rollouts, if the disruption budget in a zone is exceeded, the patch job stops, because continuing to the next zone requires completion of the patch process in the previous zone. For example, if the disruption budget has a fixed value of `10`, and 8 VMs fail to patch in the current zone, the patch job continues to patch 2 VMs at a time until the zone is completed. When that zone is completed successfully, patching begins with 10 VMs at a time in the next zone. If 10 VMs in the next zone fail to patch, the patch job stops.',
    }).exactOptional(),
    mode: z
      .enum(['MODE_UNSPECIFIED', 'ZONE_BY_ZONE', 'CONCURRENT_ZONES'])
      .meta({ description: 'Mode of the patch rollout.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Patch rollout configuration specifications. Contains details on the concurrency control when applying patch(es) to all targeted VMs.',
  })

export type PatchRollout = z.infer<typeof PatchRolloutSchema>

export const ExecutePatchJobRequestSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Description of the patch job. Length of the description is limited to 1024 characters.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Display name for this patch job. This does not have to be unique.' })
      .exactOptional(),
    dryRun: z
      .boolean()
      .meta({
        description:
          'If this patch is a dry-run only, instances are contacted but will do nothing.',
      })
      .exactOptional(),
    duration: z
      .string()
      .meta({
        description: 'Duration of the patch job. After the duration ends, the patch job times out.',
      })
      .exactOptional(),
    instanceFilter: PatchInstanceFilterSchema.meta({
      description:
        'Required. Instances to patch, either explicitly or filtered by some criteria such as zone or labels.',
    }).exactOptional(),
    patchConfig: PatchConfigSchema.meta({
      description:
        'Patch configuration being applied. If omitted, instances are patched using the default configurations.',
    }).exactOptional(),
    rollout: PatchRolloutSchema.meta({
      description: 'Rollout strategy of the patch job.',
    }).exactOptional(),
  })
  .meta({ description: 'A request message to initiate patching across Compute Engine instances.' })

export type ExecutePatchJobRequest = z.infer<typeof ExecutePatchJobRequestSchema>

export const GoogleCloudOsconfigV1OSPolicyAssignmentOperationMetadataSchema = z
  .object({
    apiMethod: z
      .enum(['API_METHOD_UNSPECIFIED', 'CREATE', 'UPDATE', 'DELETE'])
      .meta({ description: 'The OS policy assignment API method.' })
      .exactOptional(),
    osPolicyAssignment: z
      .string()
      .meta({
        description:
          'Reference to the `OSPolicyAssignment` API resource. Format: `projects/{project_number}/locations/{location}/osPolicyAssignments/{os_policy_assignment_id@revision_id}`',
      })
      .exactOptional(),
    rolloutStartTime: z.string().meta({ description: 'Rollout start time' }).exactOptional(),
    rolloutState: z
      .enum(['ROLLOUT_STATE_UNSPECIFIED', 'IN_PROGRESS', 'CANCELLING', 'CANCELLED', 'SUCCEEDED'])
      .meta({ description: 'State of the rollout' })
      .exactOptional(),
    rolloutUpdateTime: z.string().meta({ description: 'Rollout update time' }).exactOptional(),
  })
  .meta({
    description:
      'OS policy assignment operation metadata provided by OS policy assignment API methods that return long running operations.',
  })

export type GoogleCloudOsconfigV1OSPolicyAssignmentOperationMetadata = z.infer<
  typeof GoogleCloudOsconfigV1OSPolicyAssignmentOperationMetadataSchema
>

export const GuestPolicySchema = z
  .object({
    assignment: AssignmentSchema.meta({
      description:
        'Required. Specifies the VM instances that are assigned to this policy. This allows you to target sets or groups of VM instances by different parameters such as labels, names, OS, or zones. If left empty, all VM instances underneath this policy are targeted. At the same level in the resource hierarchy (that is within a project), the service prevents the creation of multiple policies that conflict with each other. For more information, see how the service [handles assignment conflicts](/compute/docs/os-config-management/create-guest-policy#handle-conflicts).',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. Time this guest policy was created.', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Description of the guest policy. Length of the description is limited to 1024 characters.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          "The etag for this guest policy. If this is provided on update, it must match the server's etag.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. Unique name of the resource in this project using one of the following forms: `projects/{project_number}/guestPolicies/{guest_policy_id}`.',
      })
      .exactOptional(),
    packageRepositories: z
      .array(PackageRepositorySchema)
      .meta({
        description:
          'A list of package repositories to configure on the VM instance. This is done before any other configs are applied so they can use these repos. Package repositories are only configured if the corresponding package manager(s) are available.',
      })
      .exactOptional(),
    packages: z
      .array(PackageSchema)
      .meta({ description: 'The software packages to be managed by this policy.' })
      .exactOptional(),
    recipes: z
      .array(SoftwareRecipeSchema)
      .meta({ description: 'A list of Recipes to install on the VM instance.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. Last time this guest policy was updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An OS Config resource representing a guest configuration policy. These policies represent the desired state for VM instance guest environments including packages to install or remove, package repository configurations, and software to install.',
  })

export type GuestPolicy = z.infer<typeof GuestPolicySchema>

export const ListGuestPoliciesResponseSchema = z
  .object({
    guestPolicies: z
      .array(GuestPolicySchema)
      .meta({ description: 'The list of GuestPolicies.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description: 'A pagination token that can be used to get the next page of guest policies.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A response message for listing guest policies.' })

export type ListGuestPoliciesResponse = z.infer<typeof ListGuestPoliciesResponseSchema>

export const OneTimeScheduleSchema = z
  .object({
    executeTime: z
      .string()
      .meta({ description: 'Required. The desired patch job execution time.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Sets the time for a one time patch deployment. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
  })

export type OneTimeSchedule = z.infer<typeof OneTimeScheduleSchema>

export const WeekDayOfMonthSchema = z
  .object({
    dayOfWeek: z
      .enum([
        'DAY_OF_WEEK_UNSPECIFIED',
        'MONDAY',
        'TUESDAY',
        'WEDNESDAY',
        'THURSDAY',
        'FRIDAY',
        'SATURDAY',
        'SUNDAY',
      ])
      .meta({ description: 'Required. A day of the week.' })
      .exactOptional(),
    dayOffset: z
      .int32()
      .meta({
        description:
          'Optional. Represents the number of days before or after the given week day of month that the patch deployment is scheduled for. For example if `week_ordinal` and `day_of_week` values point to the second day of the month and this `day_offset` value is set to `3`, the patch deployment takes place three days after the second Tuesday of the month. If this value is negative, for example -5, the patches are deployed five days before before the second Tuesday of the month. Allowed values are in range [-30, 30].',
      })
      .exactOptional(),
    weekOrdinal: z
      .int32()
      .meta({
        description:
          'Required. Week number in a month. 1-4 indicates the 1st to 4th week of the month. -1 indicates the last week of the month.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents one week day in a month. An example is "the 4th Sunday".' })

export type WeekDayOfMonth = z.infer<typeof WeekDayOfMonthSchema>

export const MonthlyScheduleSchema = z
  .object({
    monthDay: z
      .int32()
      .meta({
        description:
          'Required. One day of the month. 1-31 indicates the 1st to the 31st day. -1 indicates the last day of the month. Months without the target day will be skipped. For example, a schedule to run "every month on the 31st" will not run in February, April, June, etc.',
      })
      .exactOptional(),
    weekDayOfMonth: WeekDayOfMonthSchema.meta({
      description: 'Required. Week day in a month.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Represents a monthly schedule. An example of a valid monthly schedule is "on the third Tuesday of the month" or "on the 15th of the month".',
  })

export type MonthlySchedule = z.infer<typeof MonthlyScheduleSchema>

export const TimeOfDaySchema = z
  .object({
    hours: z
      .int32()
      .meta({
        description:
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      })
      .exactOptional(),
    minutes: z
      .int32()
      .meta({ description: 'Minutes of hour of day. Must be from 0 to 59.' })
      .exactOptional(),
    nanos: z
      .int32()
      .meta({ description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.' })
      .exactOptional(),
    seconds: z
      .int32()
      .meta({
        description:
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  })

export type TimeOfDay = z.infer<typeof TimeOfDaySchema>

export const TimeZoneSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'IANA Time Zone Database time zone, e.g. "America/New_York".' })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'Optional. IANA Time Zone Database version number, e.g. "2019a".' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
  })

export type TimeZone = z.infer<typeof TimeZoneSchema>

export const WeeklyScheduleSchema = z
  .object({
    dayOfWeek: z
      .enum([
        'DAY_OF_WEEK_UNSPECIFIED',
        'MONDAY',
        'TUESDAY',
        'WEDNESDAY',
        'THURSDAY',
        'FRIDAY',
        'SATURDAY',
        'SUNDAY',
      ])
      .meta({ description: 'Required. Day of the week.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a weekly schedule.' })

export type WeeklySchedule = z.infer<typeof WeeklyScheduleSchema>

export const RecurringScheduleSchema = z
  .object({
    endTime: z
      .string()
      .meta({
        description:
          'Optional. The end time at which a recurring patch deployment schedule is no longer active.',
      })
      .exactOptional(),
    frequency: z
      .enum(['FREQUENCY_UNSPECIFIED', 'WEEKLY', 'MONTHLY', 'DAILY'])
      .meta({ description: 'Required. The frequency unit of this recurring schedule.' })
      .exactOptional(),
    lastExecuteTime: z
      .string()
      .meta({
        description: 'Output only. The time the last patch job ran successfully.',
        readOnly: true,
      })
      .exactOptional(),
    monthly: MonthlyScheduleSchema.meta({
      description: 'Required. Schedule with monthly executions.',
    }).exactOptional(),
    nextExecuteTime: z
      .string()
      .meta({
        description: 'Output only. The time the next patch job is scheduled to run.',
        readOnly: true,
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'Optional. The time that the recurring schedule becomes effective. Defaults to `create_time` of the patch deployment.',
      })
      .exactOptional(),
    timeOfDay: TimeOfDaySchema.meta({
      description: 'Required. Time of the day to run a recurring deployment.',
    }).exactOptional(),
    timeZone: TimeZoneSchema.meta({
      description:
        'Required. Defines the time zone that `time_of_day` is relative to. The rules for daylight saving time are determined by the chosen time zone.',
    }).exactOptional(),
    weekly: WeeklyScheduleSchema.meta({
      description: 'Required. Schedule with weekly executions.',
    }).exactOptional(),
  })
  .meta({ description: 'Sets the time for recurring patch deployments.' })

export type RecurringSchedule = z.infer<typeof RecurringScheduleSchema>

export const PatchDeploymentSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description:
          'Output only. Time the patch deployment was created. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Optional. Description of the patch deployment. Length of the description is limited to 1024 characters.',
      })
      .exactOptional(),
    duration: z
      .string()
      .meta({
        description:
          'Optional. Duration of the patch. After the duration ends, the patch times out.',
      })
      .exactOptional(),
    instanceFilter: PatchInstanceFilterSchema.meta({
      description: 'Required. VM instances to patch.',
    }).exactOptional(),
    lastExecuteTime: z
      .string()
      .meta({
        description:
          'Output only. The last time a patch job was started by this deployment. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Unique name for the patch deployment resource in a project. The patch deployment name is in the form: `projects/{project_id}/patchDeployments/{patch_deployment_id}`. This field is ignored when you create a new patch deployment.',
      })
      .exactOptional(),
    oneTimeSchedule: OneTimeScheduleSchema.meta({
      description: 'Required. Schedule a one-time execution.',
    }).exactOptional(),
    patchConfig: PatchConfigSchema.meta({
      description: 'Optional. Patch configuration that is applied.',
    }).exactOptional(),
    recurringSchedule: RecurringScheduleSchema.meta({
      description: 'Required. Schedule recurring executions.',
    }).exactOptional(),
    rollout: PatchRolloutSchema.meta({
      description: 'Optional. Rollout strategy of the patch job.',
    }).exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'PAUSED'])
      .meta({ description: 'Output only. Current state of the patch deployment.', readOnly: true })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Output only. Time the patch deployment was last updated. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Patch deployments are configurations that individual patch jobs use to complete a patch. These configurations include instance filter, package repository settings, and a schedule. For more information about creating and managing patch deployments, see [Scheduling patch jobs](https://cloud.google.com/compute/docs/os-patch-management/schedule-patch-jobs).',
  })

export type PatchDeployment = z.infer<typeof PatchDeploymentSchema>

export const ListPatchDeploymentsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A pagination token that can be used to get the next page of patch deployments.',
      })
      .exactOptional(),
    patchDeployments: z
      .array(PatchDeploymentSchema)
      .meta({ description: 'The list of patch deployments.' })
      .exactOptional(),
  })
  .meta({ description: 'A response message for listing patch deployments.' })

export type ListPatchDeploymentsResponse = z.infer<typeof ListPatchDeploymentsResponseSchema>

export const PatchJobInstanceDetailsSchema = z
  .object({
    attemptCount: z
      .string()
      .meta({
        description: 'The number of times the agent that the agent attempts to apply the patch.',
      })
      .exactOptional(),
    failureReason: z
      .string()
      .meta({ description: 'If the patch fails, this field provides the reason.' })
      .exactOptional(),
    instanceSystemId: z
      .string()
      .meta({
        description:
          'The unique identifier for the instance. This identifier is defined by the server.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The instance name in the form `projects/*/zones/*/instances/*`' })
      .exactOptional(),
    state: z
      .enum([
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
      ])
      .meta({ description: 'Current state of instance patch.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Patch details for a VM instance. For more information about reviewing VM instance details, see [Listing all VM instance details for a specific patch job](https://cloud.google.com/compute/docs/os-patch-management/manage-patch-jobs#list-instance-details).',
  })

export type PatchJobInstanceDetails = z.infer<typeof PatchJobInstanceDetailsSchema>

export const ListPatchJobInstanceDetailsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'A pagination token that can be used to get the next page of results.' })
      .exactOptional(),
    patchJobInstanceDetails: z
      .array(PatchJobInstanceDetailsSchema)
      .meta({ description: 'A list of instance status.' })
      .exactOptional(),
  })
  .meta({ description: 'A response message for listing the instances details for a patch job.' })

export type ListPatchJobInstanceDetailsResponse = z.infer<
  typeof ListPatchJobInstanceDetailsResponseSchema
>

export const PatchJobInstanceDetailsSummarySchema = z
  .object({
    ackedInstanceCount: z
      .string()
      .meta({ description: 'Number of instances that have acked and will start shortly.' })
      .exactOptional(),
    applyingPatchesInstanceCount: z
      .string()
      .meta({ description: 'Number of instances that are applying patches.' })
      .exactOptional(),
    downloadingPatchesInstanceCount: z
      .string()
      .meta({ description: 'Number of instances that are downloading patches.' })
      .exactOptional(),
    failedInstanceCount: z
      .string()
      .meta({ description: 'Number of instances that failed.' })
      .exactOptional(),
    inactiveInstanceCount: z
      .string()
      .meta({ description: 'Number of instances that are inactive.' })
      .exactOptional(),
    noAgentDetectedInstanceCount: z
      .string()
      .meta({
        description:
          'Number of instances that do not appear to be running the agent. Check to ensure that the agent is installed, running, and able to communicate with the service.',
      })
      .exactOptional(),
    notifiedInstanceCount: z
      .string()
      .meta({ description: 'Number of instances notified about patch job.' })
      .exactOptional(),
    pendingInstanceCount: z
      .string()
      .meta({ description: 'Number of instances pending patch job.' })
      .exactOptional(),
    postPatchStepInstanceCount: z
      .string()
      .meta({ description: 'Number of instances that are running the post-patch step.' })
      .exactOptional(),
    prePatchStepInstanceCount: z
      .string()
      .meta({ description: 'Number of instances that are running the pre-patch step.' })
      .exactOptional(),
    rebootingInstanceCount: z
      .string()
      .meta({ description: 'Number of instances rebooting.' })
      .exactOptional(),
    startedInstanceCount: z
      .string()
      .meta({ description: 'Number of instances that have started.' })
      .exactOptional(),
    succeededInstanceCount: z
      .string()
      .meta({ description: 'Number of instances that have completed successfully.' })
      .exactOptional(),
    succeededRebootRequiredInstanceCount: z
      .string()
      .meta({ description: 'Number of instances that require reboot.' })
      .exactOptional(),
    timedOutInstanceCount: z
      .string()
      .meta({
        description: 'Number of instances that exceeded the time out while applying the patch.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A summary of the current patch state across all instances that this patch job affects. Contains counts of instances in different states. These states map to `InstancePatchState`. List patch job instance details to see the specific states of each instance.',
  })

export type PatchJobInstanceDetailsSummary = z.infer<typeof PatchJobInstanceDetailsSummarySchema>

export const PatchJobSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Time this patch job was created.' })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Description of the patch job. Length of the description is limited to 1024 characters.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Display name for this patch job. This is not a unique identifier.' })
      .exactOptional(),
    dryRun: z
      .boolean()
      .meta({
        description:
          'If this patch job is a dry run, the agent reports that it has finished without running any updates on the VM instance.',
      })
      .exactOptional(),
    duration: z
      .string()
      .meta({
        description: 'Duration of the patch job. After the duration ends, the patch job times out.',
      })
      .exactOptional(),
    errorMessage: z
      .string()
      .meta({
        description:
          'If this patch job failed, this message provides information about the failure.',
      })
      .exactOptional(),
    instanceDetailsSummary: PatchJobInstanceDetailsSummarySchema.meta({
      description: 'Summary of instance details.',
    }).exactOptional(),
    instanceFilter: PatchInstanceFilterSchema.meta({
      description: 'Instances to patch.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Unique identifier for this patch job in the form `projects/*/patchJobs/*`',
      })
      .exactOptional(),
    patchConfig: PatchConfigSchema.meta({
      description: 'Patch configuration being applied.',
    }).exactOptional(),
    patchDeployment: z
      .string()
      .meta({
        description: 'Output only. Name of the patch deployment that created this patch job.',
        readOnly: true,
      })
      .exactOptional(),
    percentComplete: z
      .number()
      .meta({
        description:
          'Reflects the overall progress of the patch job in the range of 0.0 being no progress to 100.0 being complete.',
      })
      .exactOptional(),
    rollout: PatchRolloutSchema.meta({
      description: 'Rollout strategy being applied.',
    }).exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'STARTED',
        'INSTANCE_LOOKUP',
        'PATCHING',
        'SUCCEEDED',
        'COMPLETED_WITH_ERRORS',
        'CANCELED',
        'TIMED_OUT',
      ])
      .meta({ description: 'The current state of the PatchJob.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Last time this patch job was updated.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A high level representation of a patch job that is either in progress or has completed. Instance details are not included in the job. To paginate through instance details, use `ListPatchJobInstanceDetails`. For more information about patch jobs, see [Creating patch jobs](https://cloud.google.com/compute/docs/os-patch-management/create-patch-job).',
  })

export type PatchJob = z.infer<typeof PatchJobSchema>

export const ListPatchJobsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'A pagination token that can be used to get the next page of results.' })
      .exactOptional(),
    patchJobs: z
      .array(PatchJobSchema)
      .meta({ description: 'The list of patch jobs.' })
      .exactOptional(),
  })
  .meta({ description: 'A response message for listing patch jobs.' })

export type ListPatchJobsResponse = z.infer<typeof ListPatchJobsResponseSchema>

export const LookupEffectiveGuestPolicyRequestSchema = z
  .object({
    osArchitecture: z
      .string()
      .meta({
        description:
          'Architecture of OS running on the instance. The OS Config agent only provides this field for targeting if OS Inventory is enabled for that instance.',
      })
      .exactOptional(),
    osShortName: z
      .string()
      .meta({
        description:
          'Short name of the OS running on the instance. The OS Config agent only provides this field for targeting if OS Inventory is enabled for that instance.',
      })
      .exactOptional(),
    osVersion: z
      .string()
      .meta({
        description:
          'Version of the OS running on the instance. The OS Config agent only provides this field for targeting if OS Inventory is enabled for that VM instance.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A request message for getting the effective guest policy assigned to the instance.',
  })

export type LookupEffectiveGuestPolicyRequest = z.infer<
  typeof LookupEffectiveGuestPolicyRequestSchema
>

export const OSPolicyAssignmentOperationMetadataSchema = z
  .object({
    apiMethod: z
      .enum(['API_METHOD_UNSPECIFIED', 'CREATE', 'UPDATE', 'DELETE'])
      .meta({ description: 'The OS policy assignment API method.' })
      .exactOptional(),
    osPolicyAssignment: z
      .string()
      .meta({
        description:
          'Reference to the `OSPolicyAssignment` API resource. Format: `projects/{project_number}/locations/{location}/osPolicyAssignments/{os_policy_assignment_id@revision_id}`',
      })
      .exactOptional(),
    rolloutStartTime: z.string().meta({ description: 'Rollout start time' }).exactOptional(),
    rolloutState: z
      .enum(['ROLLOUT_STATE_UNSPECIFIED', 'IN_PROGRESS', 'CANCELLING', 'CANCELLED', 'SUCCEEDED'])
      .meta({ description: 'State of the rollout' })
      .exactOptional(),
    rolloutUpdateTime: z.string().meta({ description: 'Rollout update time' }).exactOptional(),
  })
  .meta({
    description:
      'OS policy assignment operation metadata provided by OS policy assignment API methods that return long running operations.',
  })

export type OSPolicyAssignmentOperationMetadata = z.infer<
  typeof OSPolicyAssignmentOperationMetadataSchema
>

export const PausePatchDeploymentRequestSchema = z
  .object({})
  .meta({ description: 'A request message for pausing a patch deployment.' })

export type PausePatchDeploymentRequest = z.infer<typeof PausePatchDeploymentRequestSchema>

export const ResumePatchDeploymentRequestSchema = z
  .object({})
  .meta({ description: 'A request message for resuming a patch deployment.' })

export type ResumePatchDeploymentRequest = z.infer<typeof ResumePatchDeploymentRequestSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: LookupEffectiveGuestPolicyRequestSchema,
  response: EffectiveGuestPolicySchema,
})

export const getV1betaNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: PatchJobSchema,
})

export const deleteV1betaNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV1betaNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: PatchDeploymentSchema,
  response: PatchDeploymentSchema,
})

export const postV1betaNameCancelHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CancelPatchJobRequestSchema,
  response: PatchJobSchema,
})

export const postV1betaNamePauseHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: PausePatchDeploymentRequestSchema,
  response: PatchDeploymentSchema,
})

export const postV1betaNameResumeHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ResumePatchDeploymentRequestSchema,
  response: PatchDeploymentSchema,
})

export const getV1betaParentGuestPoliciesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListGuestPoliciesResponseSchema,
})

export const postV1betaParentGuestPoliciesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    guestPolicyId: z.string().exactOptional(),
  }),
  json: GuestPolicySchema,
  response: GuestPolicySchema,
})

export const getV1betaParentInstanceDetailsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListPatchJobInstanceDetailsResponseSchema,
})

export const getV1betaParentPatchDeploymentsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListPatchDeploymentsResponseSchema,
})

export const postV1betaParentPatchDeploymentsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    patchDeploymentId: z.string().exactOptional(),
  }),
  json: PatchDeploymentSchema,
  response: PatchDeploymentSchema,
})

export const getV1betaParentPatchJobsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListPatchJobsResponseSchema,
})

export const postV1betaParentPatchJobsExecuteHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ExecutePatchJobRequestSchema,
  response: PatchJobSchema,
})
