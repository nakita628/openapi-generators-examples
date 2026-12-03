import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AptRepositorySchema = v.pipe(
  v.partial(
    v.object({
      archiveType: v.pipe(
        v.picklist(['ARCHIVE_TYPE_UNSPECIFIED', 'DEB', 'DEB_SRC']),
        v.description('Type of archive files in this repository. The default behavior is DEB.'),
      ),
      components: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. List of components for this repository. Must contain at least one item.',
        ),
      ),
      distribution: v.pipe(v.string(), v.description('Required. Distribution of this repository.')),
      gpgKey: v.pipe(
        v.string(),
        v.description(
          'URI of the key file for this repository. The agent maintains a keyring at `/etc/apt/trusted.gpg.d/osconfig_agent_managed.gpg` containing all the keys in any applied guest policy.',
        ),
      ),
      uri: v.pipe(v.string(), v.description('Required. URI for this repository.')),
    }),
  ),
  v.description(
    'Represents a single Apt package repository. This repository is added to a repo file that is stored at `/etc/apt/sources.list.d/google_osconfig.list`.',
  ),
)

export type AptRepository = v.InferOutput<typeof AptRepositorySchema>

export const AptSettingsSchema = v.pipe(
  v.partial(
    v.object({
      excludes: v.pipe(
        v.array(v.string()),
        v.description('List of packages to exclude from update. These packages will be excluded'),
      ),
      exclusivePackages: v.pipe(
        v.array(v.string()),
        v.description(
          'An exclusive list of packages to be updated. These are the only packages that will be updated. If these packages are not installed, they will be ignored. This field cannot be specified with any other patch configuration fields.',
        ),
      ),
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'DIST', 'UPGRADE']),
        v.description(
          'By changing the type to DIST, the patching is performed using `apt-get dist-upgrade` instead.',
        ),
      ),
    }),
  ),
  v.description(
    'Apt patching is completed by executing `apt-get update && apt-get upgrade`. Additional options can be set to control how this is executed.',
  ),
)

export type AptSettings = v.InferOutput<typeof AptSettingsSchema>

export const AssignmentGroupLabelSchema = v.pipe(
  v.partial(
    v.object({
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Google Compute Engine instance labels that must be present for an instance to be included in this assignment group.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a group of VM intances that can be identified as having all these labels, for example "env=prod and app=web".',
  ),
)

export type AssignmentGroupLabel = v.InferOutput<typeof AssignmentGroupLabelSchema>

export const AssignmentOsTypeSchema = v.pipe(
  v.partial(
    v.object({
      osArchitecture: v.pipe(
        v.string(),
        v.description(
          'Targets VM instances with OS Inventory enabled and having the following OS architecture.',
        ),
      ),
      osShortName: v.pipe(
        v.string(),
        v.description(
          'Targets VM instances with OS Inventory enabled and having the following OS short name, for example "debian" or "windows".',
        ),
      ),
      osVersion: v.pipe(
        v.string(),
        v.description(
          'Targets VM instances with OS Inventory enabled and having the following following OS version.',
        ),
      ),
    }),
  ),
  v.description('Defines the criteria for selecting VM Instances by OS type.'),
)

export type AssignmentOsType = v.InferOutput<typeof AssignmentOsTypeSchema>

export const AssignmentSchema = v.pipe(
  v.partial(
    v.object({
      groupLabels: v.pipe(
        v.array(AssignmentGroupLabelSchema),
        v.description(
          'Targets instances matching at least one of these label sets. This allows an assignment to target disparate groups, for example "env=prod or env=staging".',
        ),
      ),
      instanceNamePrefixes: v.pipe(
        v.array(v.string()),
        v.description(
          'Targets VM instances whose name starts with one of these prefixes. Like labels, this is another way to group VM instances when targeting configs, for example prefix="prod-". Only supported for project-level policies.',
        ),
      ),
      instances: v.pipe(
        v.array(v.string()),
        v.description(
          'Targets any of the instances specified. Instances are specified by their URI in the form `zones/[ZONE]/instances/[INSTANCE_NAME]`. Instance targeting is uncommon and is supported to facilitate the management of changes by the instance or to target specific VM instances for development and testing. Only supported for project-level policies and must reference instances within this project.',
        ),
      ),
      osTypes: v.pipe(
        v.array(AssignmentOsTypeSchema),
        v.description(
          'Targets VM instances matching at least one of the following OS types. VM instances must match all supplied criteria for a given OsType to be included.',
        ),
      ),
      zones: v.pipe(
        v.array(v.string()),
        v.description(
          'Targets instances in any of these zones. Leave empty to target instances in any zone. Zonal targeting is uncommon and is supported to facilitate the management of changes by zone.',
        ),
      ),
    }),
  ),
  v.description(
    'An assignment represents the group or groups of VM instances that the policy applies to. If an assignment is empty, it applies to all VM instances. Otherwise, the targeted VM instances must meet all the criteria specified. So if both labels and zones are specified, the policy applies to VM instances with those labels and in those zones.',
  ),
)

export type Assignment = v.InferOutput<typeof AssignmentSchema>

export const CancelPatchJobRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Message for canceling a patch job.'),
)

export type CancelPatchJobRequest = v.InferOutput<typeof CancelPatchJobRequestSchema>

export const GooRepositorySchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Required. The name of the repository.')),
      url: v.pipe(v.string(), v.description('Required. The url of the repository.')),
    }),
  ),
  v.description(
    'Represents a Goo package repository. These is added to a repo file that is stored at C:/ProgramData/GooGet/repos/google_osconfig.repo.',
  ),
)

export type GooRepository = v.InferOutput<typeof GooRepositorySchema>

export const YumRepositorySchema = v.pipe(
  v.partial(
    v.object({
      baseUrl: v.pipe(
        v.string(),
        v.description('Required. The location of the repository directory.'),
      ),
      displayName: v.pipe(v.string(), v.description('The display name of the repository.')),
      gpgKeys: v.pipe(v.array(v.string()), v.description('URIs of GPG keys.')),
      id: v.pipe(
        v.string(),
        v.description(
          'Required. A one word, unique name for this repository. This is the `repo id` in the Yum config file and also the `display_name` if `display_name` is omitted. This id is also used as the unique identifier when checking for guest policy conflicts.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a single Yum package repository. This repository is added to a repo file that is stored at `/etc/yum.repos.d/google_osconfig.repo`.',
  ),
)

export type YumRepository = v.InferOutput<typeof YumRepositorySchema>

export const ZypperRepositorySchema = v.pipe(
  v.partial(
    v.object({
      baseUrl: v.pipe(
        v.string(),
        v.description('Required. The location of the repository directory.'),
      ),
      displayName: v.pipe(v.string(), v.description('The display name of the repository.')),
      gpgKeys: v.pipe(v.array(v.string()), v.description('URIs of GPG keys.')),
      id: v.pipe(
        v.string(),
        v.description(
          'Required. A one word, unique name for this repository. This is the `repo id` in the zypper config file and also the `display_name` if `display_name` is omitted. This id is also used as the unique identifier when checking for guest policy conflicts.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a single Zypper package repository. This repository is added to a repo file that is stored at `/etc/zypp/repos.d/google_osconfig.repo`.',
  ),
)

export type ZypperRepository = v.InferOutput<typeof ZypperRepositorySchema>

export const PackageRepositorySchema = v.pipe(
  v.partial(
    v.object({
      apt: v.pipe(AptRepositorySchema, v.description('An Apt Repository.')),
      goo: v.pipe(GooRepositorySchema, v.description('A Goo Repository.')),
      yum: v.pipe(YumRepositorySchema, v.description('A Yum Repository.')),
      zypper: v.pipe(ZypperRepositorySchema, v.description('A Zypper Repository.')),
    }),
  ),
  v.description('A package repository.'),
)

export type PackageRepository = v.InferOutput<typeof PackageRepositorySchema>

export const EffectiveGuestPolicySourcedPackageRepositorySchema = v.pipe(
  v.partial(
    v.object({
      packageRepository: v.pipe(
        PackageRepositorySchema,
        v.description('A software package repository to configure on the VM instance.'),
      ),
      source: v.pipe(v.string(), v.description('Name of the guest policy providing this config.')),
    }),
  ),
  v.description('A guest policy package repository including its source.'),
)

export type EffectiveGuestPolicySourcedPackageRepository = v.InferOutput<
  typeof EffectiveGuestPolicySourcedPackageRepositorySchema
>

export const PackageSchema = v.pipe(
  v.partial(
    v.object({
      desiredState: v.pipe(
        v.picklist(['DESIRED_STATE_UNSPECIFIED', 'INSTALLED', 'UPDATED', 'REMOVED']),
        v.description(
          'The desired_state the agent should maintain for this package. The default is to ensure the package is installed.',
        ),
      ),
      manager: v.pipe(
        v.picklist(['MANAGER_UNSPECIFIED', 'ANY', 'APT', 'YUM', 'ZYPPER', 'GOO']),
        v.description(
          'Type of package manager that can be used to install this package. If a system does not have the package manager, the package is not installed or removed no error message is returned. By default, or if you specify `ANY`, the agent attempts to install and remove this package using the default package manager. This is useful when creating a policy that applies to different types of systems. The default behavior is ANY.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. The name of the package. A package is uniquely identified for conflict validation by checking the package name and the manager(s) that the package targets.',
        ),
      ),
    }),
  ),
  v.description(
    'Package is a reference to the software package to be installed or removed. The agent on the VM instance uses the system package manager to apply the config. These are the commands that the agent uses to install or remove packages. Apt install: `apt-get update && apt-get -y install package1 package2 package3` remove: `apt-get -y remove package1 package2 package3` Yum install: `yum -y install package1 package2 package3` remove: `yum -y remove package1 package2 package3` Zypper install: `zypper install package1 package2 package3` remove: `zypper rm package1 package2` Googet install: `googet -noconfirm install package1 package2 package3` remove: `googet -noconfirm remove package1 package2 package3`',
  ),
)

export type Package = v.InferOutput<typeof PackageSchema>

export const EffectiveGuestPolicySourcedPackageSchema = v.pipe(
  v.partial(
    v.object({
      package: v.pipe(
        PackageSchema,
        v.description('A software package to configure on the VM instance.'),
      ),
      source: v.pipe(v.string(), v.description('Name of the guest policy providing this config.')),
    }),
  ),
  v.description('A guest policy package including its source.'),
)

export type EffectiveGuestPolicySourcedPackage = v.InferOutput<
  typeof EffectiveGuestPolicySourcedPackageSchema
>

export const SoftwareRecipeArtifactGcsSchema = v.pipe(
  v.partial(
    v.object({
      bucket: v.pipe(
        v.string(),
        v.description(
          'Bucket of the Google Cloud Storage object. Given an example URL: `https://storage.googleapis.com/my-bucket/foo/bar#1234567` this value would be `my-bucket`.',
        ),
      ),
      generation: v.pipe(
        v.string(),
        v.description(
          'Must be provided if allow_insecure is false. Generation number of the Google Cloud Storage object. `https://storage.googleapis.com/my-bucket/foo/bar#1234567` this value would be `1234567`.',
        ),
      ),
      object: v.pipe(
        v.string(),
        v.description(
          'Name of the Google Cloud Storage object. As specified [here] (https://cloud.google.com/storage/docs/naming#objectnames) Given an example URL: `https://storage.googleapis.com/my-bucket/foo/bar#1234567` this value would be `foo/bar`.',
        ),
      ),
    }),
  ),
  v.description('Specifies an artifact available as a Google Cloud Storage object.'),
)

export type SoftwareRecipeArtifactGcs = v.InferOutput<typeof SoftwareRecipeArtifactGcsSchema>

export const SoftwareRecipeArtifactRemoteSchema = v.pipe(
  v.partial(
    v.object({
      checksum: v.pipe(
        v.string(),
        v.description(
          "Must be provided if `allow_insecure` is `false`. SHA256 checksum in hex format, to compare to the checksum of the artifact. If the checksum is not empty and it doesn't match the artifact then the recipe installation fails before running any of the steps.",
        ),
      ),
      uri: v.pipe(
        v.string(),
        v.description(
          'URI from which to fetch the object. It should contain both the protocol and path following the format {protocol}://{location}.',
        ),
      ),
    }),
  ),
  v.description('Specifies an artifact available via some URI.'),
)

export type SoftwareRecipeArtifactRemote = v.InferOutput<typeof SoftwareRecipeArtifactRemoteSchema>

export const SoftwareRecipeArtifactSchema = v.pipe(
  v.partial(
    v.object({
      allowInsecure: v.pipe(
        v.boolean(),
        v.description(
          'Defaults to false. When false, recipes are subject to validations based on the artifact type: Remote: A checksum must be specified, and only protocols with transport-layer security are permitted. GCS: An object generation number must be specified.',
        ),
      ),
      gcs: v.pipe(
        SoftwareRecipeArtifactGcsSchema,
        v.description('A Google Cloud Storage artifact.'),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Required. Id of the artifact, which the installation and update steps of this recipe can reference. Artifacts in a recipe cannot have the same id.',
        ),
      ),
      remote: v.pipe(
        SoftwareRecipeArtifactRemoteSchema,
        v.description('A generic remote artifact.'),
      ),
    }),
  ),
  v.description('Specifies a resource to be used in the recipe.'),
)

export type SoftwareRecipeArtifact = v.InferOutput<typeof SoftwareRecipeArtifactSchema>

export const SoftwareRecipeStepExtractArchiveSchema = v.pipe(
  v.partial(
    v.object({
      artifactId: v.pipe(
        v.string(),
        v.description('Required. The id of the relevant artifact in the recipe.'),
      ),
      destination: v.pipe(
        v.string(),
        v.description(
          'Directory to extract archive to. Defaults to `/` on Linux or `C:\\` on Windows.',
        ),
      ),
      type: v.pipe(
        v.picklist([
          'ARCHIVE_TYPE_UNSPECIFIED',
          'TAR',
          'TAR_GZIP',
          'TAR_BZIP',
          'TAR_LZMA',
          'TAR_XZ',
          'ZIP',
        ]),
        v.description('Required. The type of the archive to extract.'),
      ),
    }),
  ),
  v.description('Extracts an archive of the type specified in the specified directory.'),
)

export type SoftwareRecipeStepExtractArchive = v.InferOutput<
  typeof SoftwareRecipeStepExtractArchiveSchema
>

export const SoftwareRecipeStepInstallDpkgSchema = v.pipe(
  v.partial(
    v.object({
      artifactId: v.pipe(
        v.string(),
        v.description('Required. The id of the relevant artifact in the recipe.'),
      ),
    }),
  ),
  v.description('Installs a deb via dpkg.'),
)

export type SoftwareRecipeStepInstallDpkg = v.InferOutput<
  typeof SoftwareRecipeStepInstallDpkgSchema
>

export const SoftwareRecipeStepCopyFileSchema = v.pipe(
  v.partial(
    v.object({
      artifactId: v.pipe(
        v.string(),
        v.description('Required. The id of the relevant artifact in the recipe.'),
      ),
      destination: v.pipe(
        v.string(),
        v.description('Required. The absolute path on the instance to put the file.'),
      ),
      overwrite: v.pipe(
        v.boolean(),
        v.description(
          'Whether to allow this step to overwrite existing files. If this is false and the file already exists the file is not overwritten and the step is considered a success. Defaults to false.',
        ),
      ),
      permissions: v.pipe(
        v.string(),
        v.description(
          'Consists of three octal digits which represent, in order, the permissions of the owner, group, and other users for the file (similarly to the numeric mode used in the linux chmod utility). Each digit represents a three bit number with the 4 bit corresponding to the read permissions, the 2 bit corresponds to the write bit, and the one bit corresponds to the execute permission. Default behavior is 755. Below are some examples of permissions and their associated values: read, write, and execute: 7 read and execute: 5 read and write: 6 read only: 4',
        ),
      ),
    }),
  ),
  v.description('Copies the artifact to the specified path on the instance.'),
)

export type SoftwareRecipeStepCopyFile = v.InferOutput<typeof SoftwareRecipeStepCopyFileSchema>

export const SoftwareRecipeStepExecFileSchema = v.pipe(
  v.partial(
    v.object({
      allowedExitCodes: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description(
          'Defaults to [0]. A list of possible return values that the program can return to indicate a success.',
        ),
      ),
      args: v.pipe(
        v.array(v.string()),
        v.description('Arguments to be passed to the provided executable.'),
      ),
      artifactId: v.pipe(
        v.string(),
        v.description('The id of the relevant artifact in the recipe.'),
      ),
      localPath: v.pipe(
        v.string(),
        v.description('The absolute path of the file on the local filesystem.'),
      ),
    }),
  ),
  v.description('Executes an artifact or local file.'),
)

export type SoftwareRecipeStepExecFile = v.InferOutput<typeof SoftwareRecipeStepExecFileSchema>

export const SoftwareRecipeStepInstallMsiSchema = v.pipe(
  v.partial(
    v.object({
      allowedExitCodes: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description(
          'Return codes that indicate that the software installed or updated successfully. Behaviour defaults to [0]',
        ),
      ),
      artifactId: v.pipe(
        v.string(),
        v.description('Required. The id of the relevant artifact in the recipe.'),
      ),
      flags: v.pipe(
        v.array(v.string()),
        v.description(
          'The flags to use when installing the MSI defaults to ["/i"] (i.e. the install flag).',
        ),
      ),
    }),
  ),
  v.description('Installs an MSI file.'),
)

export type SoftwareRecipeStepInstallMsi = v.InferOutput<typeof SoftwareRecipeStepInstallMsiSchema>

export const SoftwareRecipeStepInstallRpmSchema = v.pipe(
  v.partial(
    v.object({
      artifactId: v.pipe(
        v.string(),
        v.description('Required. The id of the relevant artifact in the recipe.'),
      ),
    }),
  ),
  v.description('Installs an rpm file via the rpm utility.'),
)

export type SoftwareRecipeStepInstallRpm = v.InferOutput<typeof SoftwareRecipeStepInstallRpmSchema>

export const SoftwareRecipeStepRunScriptSchema = v.pipe(
  v.partial(
    v.object({
      allowedExitCodes: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description(
          'Return codes that indicate that the software installed or updated successfully. Behaviour defaults to [0]',
        ),
      ),
      interpreter: v.pipe(
        v.picklist(['INTERPRETER_UNSPECIFIED', 'SHELL', 'POWERSHELL']),
        v.description(
          'The script interpreter to use to run the script. If no interpreter is specified the script is executed directly, which likely only succeed for scripts with [shebang lines](https://en.wikipedia.org/wiki/Shebang_\\(Unix\\)).',
        ),
      ),
      script: v.pipe(v.string(), v.description('Required. The shell script to be executed.')),
    }),
  ),
  v.description('Runs a script through an interpreter.'),
)

export type SoftwareRecipeStepRunScript = v.InferOutput<typeof SoftwareRecipeStepRunScriptSchema>

export const SoftwareRecipeStepSchema = v.pipe(
  v.partial(
    v.object({
      archiveExtraction: v.pipe(
        SoftwareRecipeStepExtractArchiveSchema,
        v.description('Extracts an archive into the specified directory.'),
      ),
      dpkgInstallation: v.pipe(
        SoftwareRecipeStepInstallDpkgSchema,
        v.description('Installs a deb file via dpkg.'),
      ),
      fileCopy: v.pipe(
        SoftwareRecipeStepCopyFileSchema,
        v.description('Copies a file onto the instance.'),
      ),
      fileExec: v.pipe(
        SoftwareRecipeStepExecFileSchema,
        v.description('Executes an artifact or local file.'),
      ),
      msiInstallation: v.pipe(
        SoftwareRecipeStepInstallMsiSchema,
        v.description('Installs an MSI file.'),
      ),
      rpmInstallation: v.pipe(
        SoftwareRecipeStepInstallRpmSchema,
        v.description('Installs an rpm file via the rpm utility.'),
      ),
      scriptRun: v.pipe(
        SoftwareRecipeStepRunScriptSchema,
        v.description('Runs commands in a shell.'),
      ),
    }),
  ),
  v.description('An action that can be taken as part of installing or updating a recipe.'),
)

export type SoftwareRecipeStep = v.InferOutput<typeof SoftwareRecipeStepSchema>

export const SoftwareRecipeSchema = v.pipe(
  v.partial(
    v.object({
      artifacts: v.pipe(
        v.array(SoftwareRecipeArtifactSchema),
        v.description('Resources available to be used in the steps in the recipe.'),
      ),
      desiredState: v.pipe(
        v.picklist(['DESIRED_STATE_UNSPECIFIED', 'INSTALLED', 'UPDATED', 'REMOVED']),
        v.description(
          "Default is INSTALLED. The desired state the agent should maintain for this recipe. INSTALLED: The software recipe is installed on the instance but won't be updated to new versions. UPDATED: The software recipe is installed on the instance. The recipe is updated to a higher version, if a higher version of the recipe is assigned to this instance. REMOVE: Remove is unsupported for software recipes and attempts to create or update a recipe to the REMOVE state is rejected.",
        ),
      ),
      installSteps: v.pipe(
        v.array(SoftwareRecipeStepSchema),
        v.description(
          'Actions to be taken for installing this recipe. On failure it stops executing steps and does not attempt another installation. Any steps taken (including partially completed steps) are not rolled back.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. Unique identifier for the recipe. Only one recipe with a given name is installed on an instance. Names are also used to identify resources which helps to determine whether guest policies have conflicts. This means that requests to create multiple recipes with the same name and version are rejected since they could potentially have conflicting assignments.',
        ),
      ),
      updateSteps: v.pipe(
        v.array(SoftwareRecipeStepSchema),
        v.description(
          'Actions to be taken for updating this recipe. On failure it stops executing steps and does not attempt another update for this recipe. Any steps taken (including partially completed steps) are not rolled back.',
        ),
      ),
      version: v.pipe(
        v.string(),
        v.description(
          'The version of this software recipe. Version can be up to 4 period separated numbers (e.g. 12.34.56.78).',
        ),
      ),
    }),
  ),
  v.description(
    'A software recipe is a set of instructions for installing and configuring a piece of software. It consists of a set of artifacts that are downloaded, and a set of steps that install, configure, and/or update the software. Recipes support installing and updating software from artifacts in the following formats: Zip archive, Tar archive, Windows MSI, Debian package, and RPM package. Additionally, recipes support executing a script (either defined in a file or directly in this api) in bash, sh, cmd, and powershell. Updating a software recipe If a recipe is assigned to an instance and there is a recipe with the same name but a lower version already installed and the assigned state of the recipe is `UPDATED`, then the recipe is updated to the new version. Script Working Directories Each script or execution step is run in its own temporary directory which is deleted after completing the step.',
  ),
)

export type SoftwareRecipe = v.InferOutput<typeof SoftwareRecipeSchema>

export const EffectiveGuestPolicySourcedSoftwareRecipeSchema = v.pipe(
  v.partial(
    v.object({
      softwareRecipe: v.pipe(
        SoftwareRecipeSchema,
        v.description('A software recipe to configure on the VM instance.'),
      ),
      source: v.pipe(v.string(), v.description('Name of the guest policy providing this config.')),
    }),
  ),
  v.description('A guest policy recipe including its source.'),
)

export type EffectiveGuestPolicySourcedSoftwareRecipe = v.InferOutput<
  typeof EffectiveGuestPolicySourcedSoftwareRecipeSchema
>

export const EffectiveGuestPolicySchema = v.pipe(
  v.partial(
    v.object({
      packageRepositories: v.pipe(
        v.array(EffectiveGuestPolicySourcedPackageRepositorySchema),
        v.description('List of package repository configurations assigned to the VM instance.'),
      ),
      packages: v.pipe(
        v.array(EffectiveGuestPolicySourcedPackageSchema),
        v.description('List of package configurations assigned to the VM instance.'),
      ),
      softwareRecipes: v.pipe(
        v.array(EffectiveGuestPolicySourcedSoftwareRecipeSchema),
        v.description('List of recipes assigned to the VM instance.'),
      ),
    }),
  ),
  v.description('The effective guest policy that applies to a VM instance.'),
)

export type EffectiveGuestPolicy = v.InferOutput<typeof EffectiveGuestPolicySchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const GcsObjectSchema = v.pipe(
  v.partial(
    v.object({
      bucket: v.pipe(
        v.string(),
        v.description('Required. Bucket of the Google Cloud Storage object.'),
      ),
      generationNumber: v.pipe(
        v.string(),
        v.description(
          'Required. Generation number of the Google Cloud Storage object. This is used to ensure that the ExecStep specified by this PatchJob does not change.',
        ),
      ),
      object: v.pipe(
        v.string(),
        v.description('Required. Name of the Google Cloud Storage object.'),
      ),
    }),
  ),
  v.description('Google Cloud Storage object representation.'),
)

export type GcsObject = v.InferOutput<typeof GcsObjectSchema>

export const ExecStepConfigSchema = v.pipe(
  v.partial(
    v.object({
      allowedSuccessCodes: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description(
          'Defaults to [0]. A list of possible return values that the execution can return to indicate a success.',
        ),
      ),
      gcsObject: v.pipe(
        GcsObjectSchema,
        v.description('A Google Cloud Storage object containing the executable.'),
      ),
      interpreter: v.pipe(
        v.picklist(['INTERPRETER_UNSPECIFIED', 'NONE', 'SHELL', 'POWERSHELL']),
        v.description(
          'The script interpreter to use to run the script. If no interpreter is specified the script will be executed directly, which will likely only succeed for scripts with [shebang lines] (https://en.wikipedia.org/wiki/Shebang_\\(Unix\\)).',
        ),
      ),
      localPath: v.pipe(v.string(), v.description('An absolute path to the executable on the VM.')),
    }),
  ),
  v.description('Common configurations for an ExecStep.'),
)

export type ExecStepConfig = v.InferOutput<typeof ExecStepConfigSchema>

export const ExecStepSchema = v.pipe(
  v.partial(
    v.object({
      linuxExecStepConfig: v.pipe(
        ExecStepConfigSchema,
        v.description('The ExecStepConfig for all Linux VMs targeted by the PatchJob.'),
      ),
      windowsExecStepConfig: v.pipe(
        ExecStepConfigSchema,
        v.description('The ExecStepConfig for all Windows VMs targeted by the PatchJob.'),
      ),
    }),
  ),
  v.description('A step that runs an executable for a PatchJob.'),
)

export type ExecStep = v.InferOutput<typeof ExecStepSchema>

export const PatchInstanceFilterGroupLabelSchema = v.pipe(
  v.partial(
    v.object({
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Compute Engine instance labels that must be present for a VM instance to be targeted by this filter.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a group of VMs that can be identified as having all these labels, for example "env=prod and app=web".',
  ),
)

export type PatchInstanceFilterGroupLabel = v.InferOutput<
  typeof PatchInstanceFilterGroupLabelSchema
>

export const PatchInstanceFilterSchema = v.pipe(
  v.partial(
    v.object({
      all: v.pipe(
        v.boolean(),
        v.description(
          'Target all VM instances in the project. If true, no other criteria is permitted.',
        ),
      ),
      groupLabels: v.pipe(
        v.array(PatchInstanceFilterGroupLabelSchema),
        v.description(
          'Targets VM instances matching at least one of these label sets. This allows targeting of disparate groups, for example "env=prod or env=staging".',
        ),
      ),
      instanceNamePrefixes: v.pipe(
        v.array(v.string()),
        v.description(
          'Targets VMs whose name starts with one of these prefixes. Similar to labels, this is another way to group VMs when targeting configs, for example prefix="prod-".',
        ),
      ),
      instances: v.pipe(
        v.array(v.string()),
        v.description(
          'Targets any of the VM instances specified. Instances are specified by their URI in the form `zones/[ZONE]/instances/[INSTANCE_NAME]`, `projects/[PROJECT_ID]/zones/[ZONE]/instances/[INSTANCE_NAME]`, or `https://www.googleapis.com/compute/v1/projects/[PROJECT_ID]/zones/[ZONE]/instances/[INSTANCE_NAME]`',
        ),
      ),
      zones: v.pipe(
        v.array(v.string()),
        v.description(
          'Targets VM instances in ANY of these zones. Leave empty to target VM instances in any zone.',
        ),
      ),
    }),
  ),
  v.description(
    'A filter to target VM instances for patching. The targeted VMs must meet all criteria specified. So if both labels and zones are specified, the patch job targets only VMs with those labels and in those zones.',
  ),
)

export type PatchInstanceFilter = v.InferOutput<typeof PatchInstanceFilterSchema>

export const GooSettingsSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Googet patching is performed by running `googet update`.'),
)

export type GooSettings = v.InferOutput<typeof GooSettingsSchema>

export const WindowsUpdateSettingsSchema = v.pipe(
  v.partial(
    v.object({
      classifications: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description(
          'Only apply updates of these windows update classifications. If empty, all updates are applied.',
        ),
      ),
      excludes: v.pipe(v.array(v.string()), v.description('List of KBs to exclude from update.')),
      exclusivePatches: v.pipe(
        v.array(v.string()),
        v.description(
          'An exclusive list of kbs to be updated. These are the only patches that will be updated. This field must not be used with other patch configurations.',
        ),
      ),
    }),
  ),
  v.description('Windows patching is performed using the Windows Update Agent.'),
)

export type WindowsUpdateSettings = v.InferOutput<typeof WindowsUpdateSettingsSchema>

export const YumSettingsSchema = v.pipe(
  v.partial(
    v.object({
      excludes: v.pipe(
        v.array(v.string()),
        v.description(
          'List of packages to exclude from update. These packages are excluded by using the yum `--exclude` flag.',
        ),
      ),
      exclusivePackages: v.pipe(
        v.array(v.string()),
        v.description(
          'An exclusive list of packages to be updated. These are the only packages that will be updated. If these packages are not installed, they will be ignored. This field must not be specified with any other patch configuration fields.',
        ),
      ),
      minimal: v.pipe(
        v.boolean(),
        v.description('Will cause patch to run `yum update-minimal` instead.'),
      ),
      security: v.pipe(
        v.boolean(),
        v.description(
          'Adds the `--security` flag to `yum update`. Not supported on all platforms.',
        ),
      ),
    }),
  ),
  v.description(
    'Yum patching is performed by executing `yum update`. Additional options can be set to control how this is executed. Note that not all settings are supported on all platforms.',
  ),
)

export type YumSettings = v.InferOutput<typeof YumSettingsSchema>

export const ZypperSettingsSchema = v.pipe(
  v.partial(
    v.object({
      categories: v.pipe(
        v.array(v.string()),
        v.description(
          'Install only patches with these categories. Common categories include security, recommended, and feature.',
        ),
      ),
      excludes: v.pipe(
        v.array(v.string()),
        v.description('List of patches to exclude from update.'),
      ),
      exclusivePatches: v.pipe(
        v.array(v.string()),
        v.description(
          "An exclusive list of patches to be updated. These are the only patches that will be installed using 'zypper patch patch:' command. This field must not be used with any other patch configuration fields.",
        ),
      ),
      severities: v.pipe(
        v.array(v.string()),
        v.description(
          'Install only patches with these severities. Common severities include critical, important, moderate, and low.',
        ),
      ),
      withOptional: v.pipe(
        v.boolean(),
        v.description('Adds the `--with-optional` flag to `zypper patch`.'),
      ),
      withUpdate: v.pipe(
        v.boolean(),
        v.description('Adds the `--with-update` flag, to `zypper patch`.'),
      ),
    }),
  ),
  v.description(
    'Zypper patching is performed by running `zypper patch`. See also https://en.opensuse.org/SDB:Zypper_manual.',
  ),
)

export type ZypperSettings = v.InferOutput<typeof ZypperSettingsSchema>

export const PatchConfigSchema = v.pipe(
  v.partial(
    v.object({
      apt: v.pipe(
        AptSettingsSchema,
        v.description(
          'Apt update settings. Use this setting to override the default `apt` patch rules.',
        ),
      ),
      goo: v.pipe(
        GooSettingsSchema,
        v.description(
          'Goo update settings. Use this setting to override the default `goo` patch rules.',
        ),
      ),
      migInstancesAllowed: v.pipe(
        v.boolean(),
        v.description('Allows the patch job to run on Managed instance groups (MIGs).'),
      ),
      postStep: v.pipe(
        ExecStepSchema,
        v.description('The `ExecStep` to run after the patch update.'),
      ),
      preStep: v.pipe(
        ExecStepSchema,
        v.description('The `ExecStep` to run before the patch update.'),
      ),
      rebootConfig: v.pipe(
        v.picklist(['REBOOT_CONFIG_UNSPECIFIED', 'DEFAULT', 'ALWAYS', 'NEVER']),
        v.description('Post-patch reboot settings.'),
      ),
      windowsUpdate: v.pipe(
        WindowsUpdateSettingsSchema,
        v.description(
          'Windows update settings. Use this override the default windows patch rules.',
        ),
      ),
      yum: v.pipe(
        YumSettingsSchema,
        v.description(
          'Yum update settings. Use this setting to override the default `yum` patch rules.',
        ),
      ),
      zypper: v.pipe(
        ZypperSettingsSchema,
        v.description(
          'Zypper update settings. Use this setting to override the default `zypper` patch rules.',
        ),
      ),
    }),
  ),
  v.description(
    'Patch configuration specifications. Contains details on how to apply the patch(es) to a VM instance.',
  ),
)

export type PatchConfig = v.InferOutput<typeof PatchConfigSchema>

export const FixedOrPercentSchema = v.pipe(
  v.partial(
    v.object({
      fixed: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Specifies a fixed value.'),
      ),
      percent: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Specifies the relative value defined as a percentage, which will be multiplied by a reference value.',
        ),
      ),
    }),
  ),
  v.description(
    'Message encapsulating a value that can be either absolute ("fixed") or relative ("percent") to a value.',
  ),
)

export type FixedOrPercent = v.InferOutput<typeof FixedOrPercentSchema>

export const PatchRolloutSchema = v.pipe(
  v.partial(
    v.object({
      disruptionBudget: v.pipe(
        FixedOrPercentSchema,
        v.description(
          'The maximum number (or percentage) of VMs per zone to disrupt at any given moment. The number of VMs calculated from multiplying the percentage by the total number of VMs in a zone is rounded up. During patching, a VM is considered disrupted from the time the agent is notified to begin until patching has completed. This disruption time includes the time to complete reboot and any post-patch steps. A VM contributes to the disruption budget if its patching operation fails either when applying the patches, running pre or post patch steps, or if it fails to respond with a success notification before timing out. VMs that are not running or do not have an active agent do not count toward this disruption budget. For zone-by-zone rollouts, if the disruption budget in a zone is exceeded, the patch job stops, because continuing to the next zone requires completion of the patch process in the previous zone. For example, if the disruption budget has a fixed value of `10`, and 8 VMs fail to patch in the current zone, the patch job continues to patch 2 VMs at a time until the zone is completed. When that zone is completed successfully, patching begins with 10 VMs at a time in the next zone. If 10 VMs in the next zone fail to patch, the patch job stops.',
        ),
      ),
      mode: v.pipe(
        v.picklist(['MODE_UNSPECIFIED', 'ZONE_BY_ZONE', 'CONCURRENT_ZONES']),
        v.description('Mode of the patch rollout.'),
      ),
    }),
  ),
  v.description(
    'Patch rollout configuration specifications. Contains details on the concurrency control when applying patch(es) to all targeted VMs.',
  ),
)

export type PatchRollout = v.InferOutput<typeof PatchRolloutSchema>

export const ExecutePatchJobRequestSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Description of the patch job. Length of the description is limited to 1024 characters.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('Display name for this patch job. This does not have to be unique.'),
      ),
      dryRun: v.pipe(
        v.boolean(),
        v.description(
          'If this patch is a dry-run only, instances are contacted but will do nothing.',
        ),
      ),
      duration: v.pipe(
        v.string(),
        v.description(
          'Duration of the patch job. After the duration ends, the patch job times out.',
        ),
      ),
      instanceFilter: v.pipe(
        PatchInstanceFilterSchema,
        v.description(
          'Required. Instances to patch, either explicitly or filtered by some criteria such as zone or labels.',
        ),
      ),
      patchConfig: v.pipe(
        PatchConfigSchema,
        v.description(
          'Patch configuration being applied. If omitted, instances are patched using the default configurations.',
        ),
      ),
      rollout: v.pipe(PatchRolloutSchema, v.description('Rollout strategy of the patch job.')),
    }),
  ),
  v.description('A request message to initiate patching across Compute Engine instances.'),
)

export type ExecutePatchJobRequest = v.InferOutput<typeof ExecutePatchJobRequestSchema>

export const GoogleCloudOsconfigV1OSPolicyAssignmentOperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      apiMethod: v.pipe(
        v.picklist(['API_METHOD_UNSPECIFIED', 'CREATE', 'UPDATE', 'DELETE']),
        v.description('The OS policy assignment API method.'),
      ),
      osPolicyAssignment: v.pipe(
        v.string(),
        v.description(
          'Reference to the `OSPolicyAssignment` API resource. Format: `projects/{project_number}/locations/{location}/osPolicyAssignments/{os_policy_assignment_id@revision_id}`',
        ),
      ),
      rolloutStartTime: v.pipe(v.string(), v.description('Rollout start time')),
      rolloutState: v.pipe(
        v.picklist([
          'ROLLOUT_STATE_UNSPECIFIED',
          'IN_PROGRESS',
          'CANCELLING',
          'CANCELLED',
          'SUCCEEDED',
        ]),
        v.description('State of the rollout'),
      ),
      rolloutUpdateTime: v.pipe(v.string(), v.description('Rollout update time')),
    }),
  ),
  v.description(
    'OS policy assignment operation metadata provided by OS policy assignment API methods that return long running operations.',
  ),
)

export type GoogleCloudOsconfigV1OSPolicyAssignmentOperationMetadata = v.InferOutput<
  typeof GoogleCloudOsconfigV1OSPolicyAssignmentOperationMetadataSchema
>

export const GuestPolicySchema = v.pipe(
  v.partial(
    v.object({
      assignment: v.pipe(
        AssignmentSchema,
        v.description(
          'Required. Specifies the VM instances that are assigned to this policy. This allows you to target sets or groups of VM instances by different parameters such as labels, names, OS, or zones. If left empty, all VM instances underneath this policy are targeted. At the same level in the resource hierarchy (that is within a project), the service prevents the creation of multiple policies that conflict with each other. For more information, see how the service [handles assignment conflicts](/compute/docs/os-config-management/create-guest-policy#handle-conflicts).',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Time this guest policy was created.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Description of the guest policy. Length of the description is limited to 1024 characters.',
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          "The etag for this guest policy. If this is provided on update, it must match the server's etag.",
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. Unique name of the resource in this project using one of the following forms: `projects/{project_number}/guestPolicies/{guest_policy_id}`.',
        ),
      ),
      packageRepositories: v.pipe(
        v.array(PackageRepositorySchema),
        v.description(
          'A list of package repositories to configure on the VM instance. This is done before any other configs are applied so they can use these repos. Package repositories are only configured if the corresponding package manager(s) are available.',
        ),
      ),
      packages: v.pipe(
        v.array(PackageSchema),
        v.description('The software packages to be managed by this policy.'),
      ),
      recipes: v.pipe(
        v.array(SoftwareRecipeSchema),
        v.description('A list of Recipes to install on the VM instance.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Last time this guest policy was updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'An OS Config resource representing a guest configuration policy. These policies represent the desired state for VM instance guest environments including packages to install or remove, package repository configurations, and software to install.',
  ),
)

export type GuestPolicy = v.InferOutput<typeof GuestPolicySchema>

export const ListGuestPoliciesResponseSchema = v.pipe(
  v.partial(
    v.object({
      guestPolicies: v.pipe(
        v.array(GuestPolicySchema),
        v.description('The list of GuestPolicies.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A pagination token that can be used to get the next page of guest policies.',
        ),
      ),
    }),
  ),
  v.description('A response message for listing guest policies.'),
)

export type ListGuestPoliciesResponse = v.InferOutput<typeof ListGuestPoliciesResponseSchema>

export const OneTimeScheduleSchema = v.pipe(
  v.partial(
    v.object({
      executeTime: v.pipe(
        v.string(),
        v.description('Required. The desired patch job execution time.'),
      ),
    }),
  ),
  v.description(
    'Sets the time for a one time patch deployment. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
  ),
)

export type OneTimeSchedule = v.InferOutput<typeof OneTimeScheduleSchema>

export const WeekDayOfMonthSchema = v.pipe(
  v.partial(
    v.object({
      dayOfWeek: v.pipe(
        v.picklist([
          'DAY_OF_WEEK_UNSPECIFIED',
          'MONDAY',
          'TUESDAY',
          'WEDNESDAY',
          'THURSDAY',
          'FRIDAY',
          'SATURDAY',
          'SUNDAY',
        ]),
        v.description('Required. A day of the week.'),
      ),
      dayOffset: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. Represents the number of days before or after the given week day of month that the patch deployment is scheduled for. For example if `week_ordinal` and `day_of_week` values point to the second day of the month and this `day_offset` value is set to `3`, the patch deployment takes place three days after the second Tuesday of the month. If this value is negative, for example -5, the patches are deployed five days before before the second Tuesday of the month. Allowed values are in range [-30, 30].',
        ),
      ),
      weekOrdinal: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Required. Week number in a month. 1-4 indicates the 1st to 4th week of the month. -1 indicates the last week of the month.',
        ),
      ),
    }),
  ),
  v.description('Represents one week day in a month. An example is "the 4th Sunday".'),
)

export type WeekDayOfMonth = v.InferOutput<typeof WeekDayOfMonthSchema>

export const MonthlyScheduleSchema = v.pipe(
  v.partial(
    v.object({
      monthDay: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Required. One day of the month. 1-31 indicates the 1st to the 31st day. -1 indicates the last day of the month. Months without the target day will be skipped. For example, a schedule to run "every month on the 31st" will not run in February, April, June, etc.',
        ),
      ),
      weekDayOfMonth: v.pipe(WeekDayOfMonthSchema, v.description('Required. Week day in a month.')),
    }),
  ),
  v.description(
    'Represents a monthly schedule. An example of a valid monthly schedule is "on the third Tuesday of the month" or "on the 15th of the month".',
  ),
)

export type MonthlySchedule = v.InferOutput<typeof MonthlyScheduleSchema>

export const TimeOfDaySchema = v.pipe(
  v.partial(
    v.object({
      hours: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
        ),
      ),
      minutes: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Minutes of hour of day. Must be from 0 to 59.'),
      ),
      nanos: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.'),
      ),
      seconds: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  ),
)

export type TimeOfDay = v.InferOutput<typeof TimeOfDaySchema>

export const TimeZoneSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('IANA Time Zone Database time zone, e.g. "America/New_York".'),
      ),
      version: v.pipe(
        v.string(),
        v.description('Optional. IANA Time Zone Database version number, e.g. "2019a".'),
      ),
    }),
  ),
  v.description(
    'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
  ),
)

export type TimeZone = v.InferOutput<typeof TimeZoneSchema>

export const WeeklyScheduleSchema = v.pipe(
  v.partial(
    v.object({
      dayOfWeek: v.pipe(
        v.picklist([
          'DAY_OF_WEEK_UNSPECIFIED',
          'MONDAY',
          'TUESDAY',
          'WEDNESDAY',
          'THURSDAY',
          'FRIDAY',
          'SATURDAY',
          'SUNDAY',
        ]),
        v.description('Required. Day of the week.'),
      ),
    }),
  ),
  v.description('Represents a weekly schedule.'),
)

export type WeeklySchedule = v.InferOutput<typeof WeeklyScheduleSchema>

export const RecurringScheduleSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description(
          'Optional. The end time at which a recurring patch deployment schedule is no longer active.',
        ),
      ),
      frequency: v.pipe(
        v.picklist(['FREQUENCY_UNSPECIFIED', 'WEEKLY', 'MONTHLY', 'DAILY']),
        v.description('Required. The frequency unit of this recurring schedule.'),
      ),
      lastExecuteTime: v.pipe(
        v.string(),
        v.description('Output only. The time the last patch job ran successfully.'),
        v.metadata({ readOnly: true }),
      ),
      monthly: v.pipe(
        MonthlyScheduleSchema,
        v.description('Required. Schedule with monthly executions.'),
      ),
      nextExecuteTime: v.pipe(
        v.string(),
        v.description('Output only. The time the next patch job is scheduled to run.'),
        v.metadata({ readOnly: true }),
      ),
      startTime: v.pipe(
        v.string(),
        v.description(
          'Optional. The time that the recurring schedule becomes effective. Defaults to `create_time` of the patch deployment.',
        ),
      ),
      timeOfDay: v.pipe(
        TimeOfDaySchema,
        v.description('Required. Time of the day to run a recurring deployment.'),
      ),
      timeZone: v.pipe(
        TimeZoneSchema,
        v.description(
          'Required. Defines the time zone that `time_of_day` is relative to. The rules for daylight saving time are determined by the chosen time zone.',
        ),
      ),
      weekly: v.pipe(
        WeeklyScheduleSchema,
        v.description('Required. Schedule with weekly executions.'),
      ),
    }),
  ),
  v.description('Sets the time for recurring patch deployments.'),
)

export type RecurringSchedule = v.InferOutput<typeof RecurringScheduleSchema>

export const PatchDeploymentSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description(
          'Output only. Time the patch deployment was created. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
        ),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. Description of the patch deployment. Length of the description is limited to 1024 characters.',
        ),
      ),
      duration: v.pipe(
        v.string(),
        v.description(
          'Optional. Duration of the patch. After the duration ends, the patch times out.',
        ),
      ),
      instanceFilter: v.pipe(
        PatchInstanceFilterSchema,
        v.description('Required. VM instances to patch.'),
      ),
      lastExecuteTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The last time a patch job was started by this deployment. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Unique name for the patch deployment resource in a project. The patch deployment name is in the form: `projects/{project_id}/patchDeployments/{patch_deployment_id}`. This field is ignored when you create a new patch deployment.',
        ),
      ),
      oneTimeSchedule: v.pipe(
        OneTimeScheduleSchema,
        v.description('Required. Schedule a one-time execution.'),
      ),
      patchConfig: v.pipe(
        PatchConfigSchema,
        v.description('Optional. Patch configuration that is applied.'),
      ),
      recurringSchedule: v.pipe(
        RecurringScheduleSchema,
        v.description('Required. Schedule recurring executions.'),
      ),
      rollout: v.pipe(
        PatchRolloutSchema,
        v.description('Optional. Rollout strategy of the patch job.'),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'PAUSED']),
        v.description('Output only. Current state of the patch deployment.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Output only. Time the patch deployment was last updated. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Patch deployments are configurations that individual patch jobs use to complete a patch. These configurations include instance filter, package repository settings, and a schedule. For more information about creating and managing patch deployments, see [Scheduling patch jobs](https://cloud.google.com/compute/docs/os-patch-management/schedule-patch-jobs).',
  ),
)

export type PatchDeployment = v.InferOutput<typeof PatchDeploymentSchema>

export const ListPatchDeploymentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A pagination token that can be used to get the next page of patch deployments.',
        ),
      ),
      patchDeployments: v.pipe(
        v.array(PatchDeploymentSchema),
        v.description('The list of patch deployments.'),
      ),
    }),
  ),
  v.description('A response message for listing patch deployments.'),
)

export type ListPatchDeploymentsResponse = v.InferOutput<typeof ListPatchDeploymentsResponseSchema>

export const PatchJobInstanceDetailsSchema = v.pipe(
  v.partial(
    v.object({
      attemptCount: v.pipe(
        v.string(),
        v.description('The number of times the agent that the agent attempts to apply the patch.'),
      ),
      failureReason: v.pipe(
        v.string(),
        v.description('If the patch fails, this field provides the reason.'),
      ),
      instanceSystemId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier for the instance. This identifier is defined by the server.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('The instance name in the form `projects/*/zones/*/instances/*`'),
      ),
      state: v.pipe(
        v.picklist([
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
        ]),
        v.description('Current state of instance patch.'),
      ),
    }),
  ),
  v.description(
    'Patch details for a VM instance. For more information about reviewing VM instance details, see [Listing all VM instance details for a specific patch job](https://cloud.google.com/compute/docs/os-patch-management/manage-patch-jobs#list-instance-details).',
  ),
)

export type PatchJobInstanceDetails = v.InferOutput<typeof PatchJobInstanceDetailsSchema>

export const ListPatchJobInstanceDetailsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('A pagination token that can be used to get the next page of results.'),
      ),
      patchJobInstanceDetails: v.pipe(
        v.array(PatchJobInstanceDetailsSchema),
        v.description('A list of instance status.'),
      ),
    }),
  ),
  v.description('A response message for listing the instances details for a patch job.'),
)

export type ListPatchJobInstanceDetailsResponse = v.InferOutput<
  typeof ListPatchJobInstanceDetailsResponseSchema
>

export const PatchJobInstanceDetailsSummarySchema = v.pipe(
  v.partial(
    v.object({
      ackedInstanceCount: v.pipe(
        v.string(),
        v.description('Number of instances that have acked and will start shortly.'),
      ),
      applyingPatchesInstanceCount: v.pipe(
        v.string(),
        v.description('Number of instances that are applying patches.'),
      ),
      downloadingPatchesInstanceCount: v.pipe(
        v.string(),
        v.description('Number of instances that are downloading patches.'),
      ),
      failedInstanceCount: v.pipe(v.string(), v.description('Number of instances that failed.')),
      inactiveInstanceCount: v.pipe(
        v.string(),
        v.description('Number of instances that are inactive.'),
      ),
      noAgentDetectedInstanceCount: v.pipe(
        v.string(),
        v.description(
          'Number of instances that do not appear to be running the agent. Check to ensure that the agent is installed, running, and able to communicate with the service.',
        ),
      ),
      notifiedInstanceCount: v.pipe(
        v.string(),
        v.description('Number of instances notified about patch job.'),
      ),
      pendingInstanceCount: v.pipe(
        v.string(),
        v.description('Number of instances pending patch job.'),
      ),
      postPatchStepInstanceCount: v.pipe(
        v.string(),
        v.description('Number of instances that are running the post-patch step.'),
      ),
      prePatchStepInstanceCount: v.pipe(
        v.string(),
        v.description('Number of instances that are running the pre-patch step.'),
      ),
      rebootingInstanceCount: v.pipe(v.string(), v.description('Number of instances rebooting.')),
      startedInstanceCount: v.pipe(
        v.string(),
        v.description('Number of instances that have started.'),
      ),
      succeededInstanceCount: v.pipe(
        v.string(),
        v.description('Number of instances that have completed successfully.'),
      ),
      succeededRebootRequiredInstanceCount: v.pipe(
        v.string(),
        v.description('Number of instances that require reboot.'),
      ),
      timedOutInstanceCount: v.pipe(
        v.string(),
        v.description('Number of instances that exceeded the time out while applying the patch.'),
      ),
    }),
  ),
  v.description(
    'A summary of the current patch state across all instances that this patch job affects. Contains counts of instances in different states. These states map to `InstancePatchState`. List patch job instance details to see the specific states of each instance.',
  ),
)

export type PatchJobInstanceDetailsSummary = v.InferOutput<
  typeof PatchJobInstanceDetailsSummarySchema
>

export const PatchJobSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(v.string(), v.description('Time this patch job was created.')),
      description: v.pipe(
        v.string(),
        v.description(
          'Description of the patch job. Length of the description is limited to 1024 characters.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('Display name for this patch job. This is not a unique identifier.'),
      ),
      dryRun: v.pipe(
        v.boolean(),
        v.description(
          'If this patch job is a dry run, the agent reports that it has finished without running any updates on the VM instance.',
        ),
      ),
      duration: v.pipe(
        v.string(),
        v.description(
          'Duration of the patch job. After the duration ends, the patch job times out.',
        ),
      ),
      errorMessage: v.pipe(
        v.string(),
        v.description(
          'If this patch job failed, this message provides information about the failure.',
        ),
      ),
      instanceDetailsSummary: v.pipe(
        PatchJobInstanceDetailsSummarySchema,
        v.description('Summary of instance details.'),
      ),
      instanceFilter: v.pipe(PatchInstanceFilterSchema, v.description('Instances to patch.')),
      name: v.pipe(
        v.string(),
        v.description('Unique identifier for this patch job in the form `projects/*/patchJobs/*`'),
      ),
      patchConfig: v.pipe(PatchConfigSchema, v.description('Patch configuration being applied.')),
      patchDeployment: v.pipe(
        v.string(),
        v.description('Output only. Name of the patch deployment that created this patch job.'),
        v.metadata({ readOnly: true }),
      ),
      percentComplete: v.pipe(
        v.number(),
        v.description(
          'Reflects the overall progress of the patch job in the range of 0.0 being no progress to 100.0 being complete.',
        ),
      ),
      rollout: v.pipe(PatchRolloutSchema, v.description('Rollout strategy being applied.')),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'STARTED',
          'INSTANCE_LOOKUP',
          'PATCHING',
          'SUCCEEDED',
          'COMPLETED_WITH_ERRORS',
          'CANCELED',
          'TIMED_OUT',
        ]),
        v.description('The current state of the PatchJob.'),
      ),
      updateTime: v.pipe(v.string(), v.description('Last time this patch job was updated.')),
    }),
  ),
  v.description(
    'A high level representation of a patch job that is either in progress or has completed. Instance details are not included in the job. To paginate through instance details, use `ListPatchJobInstanceDetails`. For more information about patch jobs, see [Creating patch jobs](https://cloud.google.com/compute/docs/os-patch-management/create-patch-job).',
  ),
)

export type PatchJob = v.InferOutput<typeof PatchJobSchema>

export const ListPatchJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('A pagination token that can be used to get the next page of results.'),
      ),
      patchJobs: v.pipe(v.array(PatchJobSchema), v.description('The list of patch jobs.')),
    }),
  ),
  v.description('A response message for listing patch jobs.'),
)

export type ListPatchJobsResponse = v.InferOutput<typeof ListPatchJobsResponseSchema>

export const LookupEffectiveGuestPolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      osArchitecture: v.pipe(
        v.string(),
        v.description(
          'Architecture of OS running on the instance. The OS Config agent only provides this field for targeting if OS Inventory is enabled for that instance.',
        ),
      ),
      osShortName: v.pipe(
        v.string(),
        v.description(
          'Short name of the OS running on the instance. The OS Config agent only provides this field for targeting if OS Inventory is enabled for that instance.',
        ),
      ),
      osVersion: v.pipe(
        v.string(),
        v.description(
          'Version of the OS running on the instance. The OS Config agent only provides this field for targeting if OS Inventory is enabled for that VM instance.',
        ),
      ),
    }),
  ),
  v.description(
    'A request message for getting the effective guest policy assigned to the instance.',
  ),
)

export type LookupEffectiveGuestPolicyRequest = v.InferOutput<
  typeof LookupEffectiveGuestPolicyRequestSchema
>

export const OSPolicyAssignmentOperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      apiMethod: v.pipe(
        v.picklist(['API_METHOD_UNSPECIFIED', 'CREATE', 'UPDATE', 'DELETE']),
        v.description('The OS policy assignment API method.'),
      ),
      osPolicyAssignment: v.pipe(
        v.string(),
        v.description(
          'Reference to the `OSPolicyAssignment` API resource. Format: `projects/{project_number}/locations/{location}/osPolicyAssignments/{os_policy_assignment_id@revision_id}`',
        ),
      ),
      rolloutStartTime: v.pipe(v.string(), v.description('Rollout start time')),
      rolloutState: v.pipe(
        v.picklist([
          'ROLLOUT_STATE_UNSPECIFIED',
          'IN_PROGRESS',
          'CANCELLING',
          'CANCELLED',
          'SUCCEEDED',
        ]),
        v.description('State of the rollout'),
      ),
      rolloutUpdateTime: v.pipe(v.string(), v.description('Rollout update time')),
    }),
  ),
  v.description(
    'OS policy assignment operation metadata provided by OS policy assignment API methods that return long running operations.',
  ),
)

export type OSPolicyAssignmentOperationMetadata = v.InferOutput<
  typeof OSPolicyAssignmentOperationMetadataSchema
>

export const PausePatchDeploymentRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request message for pausing a patch deployment.'),
)

export type PausePatchDeploymentRequest = v.InferOutput<typeof PausePatchDeploymentRequestSchema>

export const ResumePatchDeploymentRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request message for resuming a patch deployment.'),
)

export type ResumePatchDeploymentRequest = v.InferOutput<typeof ResumePatchDeploymentRequestSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  param: v.object({ instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: LookupEffectiveGuestPolicyRequestSchema,
  response: EffectiveGuestPolicySchema,
})

export const getV1betaNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: PatchJobSchema,
})

export const deleteV1betaNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const patchV1betaNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: PatchDeploymentSchema,
  response: PatchDeploymentSchema,
})

export const postV1betaNameCancelHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CancelPatchJobRequestSchema,
  response: PatchJobSchema,
})

export const postV1betaNamePauseHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: PausePatchDeploymentRequestSchema,
  response: PatchDeploymentSchema,
})

export const postV1betaNameResumeHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ResumePatchDeploymentRequestSchema,
  response: PatchDeploymentSchema,
})

export const getV1betaParentGuestPoliciesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListGuestPoliciesResponseSchema,
})

export const postV1betaParentGuestPoliciesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      guestPolicyId: v.string(),
    }),
  ),
  json: GuestPolicySchema,
  response: GuestPolicySchema,
})

export const getV1betaParentInstanceDetailsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListPatchJobInstanceDetailsResponseSchema,
})

export const getV1betaParentPatchDeploymentsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListPatchDeploymentsResponseSchema,
})

export const postV1betaParentPatchDeploymentsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      patchDeploymentId: v.string(),
    }),
  ),
  json: PatchDeploymentSchema,
  response: PatchDeploymentSchema,
})

export const getV1betaParentPatchJobsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListPatchJobsResponseSchema,
})

export const postV1betaParentPatchJobsExecuteHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ExecutePatchJobRequestSchema,
  response: PatchJobSchema,
})
