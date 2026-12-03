import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AptRepositorySchema = type({
  'archiveType?': type("'ARCHIVE_TYPE_UNSPECIFIED' | 'DEB' | 'DEB_SRC'").describe(
    'Type of archive files in this repository. The default behavior is DEB.',
  ),
  'components?': type('string[]').describe(
    'Required. List of components for this repository. Must contain at least one item.',
  ),
  'distribution?': type('string').describe('Required. Distribution of this repository.'),
  'gpgKey?': type('string').describe(
    'URI of the key file for this repository. The agent maintains a keyring at `/etc/apt/trusted.gpg.d/osconfig_agent_managed.gpg` containing all the keys in any applied guest policy.',
  ),
  'uri?': type('string').describe('Required. URI for this repository.'),
}).describe(
  'Represents a single Apt package repository. This repository is added to a repo file that is stored at `/etc/apt/sources.list.d/google_osconfig.list`.',
)

export type AptRepository = typeof AptRepositorySchema.infer

export const AptSettingsSchema = type({
  'excludes?': type('string[]').describe(
    'List of packages to exclude from update. These packages will be excluded',
  ),
  'exclusivePackages?': type('string[]').describe(
    'An exclusive list of packages to be updated. These are the only packages that will be updated. If these packages are not installed, they will be ignored. This field cannot be specified with any other patch configuration fields.',
  ),
  'type?': type("'TYPE_UNSPECIFIED' | 'DIST' | 'UPGRADE'").describe(
    'By changing the type to DIST, the patching is performed using `apt-get dist-upgrade` instead.',
  ),
}).describe(
  'Apt patching is completed by executing `apt-get update && apt-get upgrade`. Additional options can be set to control how this is executed.',
)

export type AptSettings = typeof AptSettingsSchema.infer

export const AssignmentGroupLabelSchema = type({
  'labels?': type({ '[string]': 'string' }).describe(
    'Google Compute Engine instance labels that must be present for an instance to be included in this assignment group.',
  ),
}).describe(
  'Represents a group of VM intances that can be identified as having all these labels, for example "env=prod and app=web".',
)

export type AssignmentGroupLabel = typeof AssignmentGroupLabelSchema.infer

export const AssignmentOsTypeSchema = type({
  'osArchitecture?': type('string').describe(
    'Targets VM instances with OS Inventory enabled and having the following OS architecture.',
  ),
  'osShortName?': type('string').describe(
    'Targets VM instances with OS Inventory enabled and having the following OS short name, for example "debian" or "windows".',
  ),
  'osVersion?': type('string').describe(
    'Targets VM instances with OS Inventory enabled and having the following following OS version.',
  ),
}).describe('Defines the criteria for selecting VM Instances by OS type.')

export type AssignmentOsType = typeof AssignmentOsTypeSchema.infer

export const AssignmentSchema = type({
  'groupLabels?': type(AssignmentGroupLabelSchema)
    .array()
    .describe(
      'Targets instances matching at least one of these label sets. This allows an assignment to target disparate groups, for example "env=prod or env=staging".',
    ),
  'instanceNamePrefixes?': type('string[]').describe(
    'Targets VM instances whose name starts with one of these prefixes. Like labels, this is another way to group VM instances when targeting configs, for example prefix="prod-". Only supported for project-level policies.',
  ),
  'instances?': type('string[]').describe(
    'Targets any of the instances specified. Instances are specified by their URI in the form `zones/[ZONE]/instances/[INSTANCE_NAME]`. Instance targeting is uncommon and is supported to facilitate the management of changes by the instance or to target specific VM instances for development and testing. Only supported for project-level policies and must reference instances within this project.',
  ),
  'osTypes?': type(AssignmentOsTypeSchema)
    .array()
    .describe(
      'Targets VM instances matching at least one of the following OS types. VM instances must match all supplied criteria for a given OsType to be included.',
    ),
  'zones?': type('string[]').describe(
    'Targets instances in any of these zones. Leave empty to target instances in any zone. Zonal targeting is uncommon and is supported to facilitate the management of changes by zone.',
  ),
}).describe(
  'An assignment represents the group or groups of VM instances that the policy applies to. If an assignment is empty, it applies to all VM instances. Otherwise, the targeted VM instances must meet all the criteria specified. So if both labels and zones are specified, the policy applies to VM instances with those labels and in those zones.',
)

export type Assignment = typeof AssignmentSchema.infer

export const CancelPatchJobRequestSchema = type({}).describe('Message for canceling a patch job.')

export type CancelPatchJobRequest = typeof CancelPatchJobRequestSchema.infer

export const GooRepositorySchema = type({
  'name?': type('string').describe('Required. The name of the repository.'),
  'url?': type('string').describe('Required. The url of the repository.'),
}).describe(
  'Represents a Goo package repository. These is added to a repo file that is stored at C:/ProgramData/GooGet/repos/google_osconfig.repo.',
)

export type GooRepository = typeof GooRepositorySchema.infer

export const YumRepositorySchema = type({
  'baseUrl?': type('string').describe('Required. The location of the repository directory.'),
  'displayName?': type('string').describe('The display name of the repository.'),
  'gpgKeys?': type('string[]').describe('URIs of GPG keys.'),
  'id?': type('string').describe(
    'Required. A one word, unique name for this repository. This is the `repo id` in the Yum config file and also the `display_name` if `display_name` is omitted. This id is also used as the unique identifier when checking for guest policy conflicts.',
  ),
}).describe(
  'Represents a single Yum package repository. This repository is added to a repo file that is stored at `/etc/yum.repos.d/google_osconfig.repo`.',
)

export type YumRepository = typeof YumRepositorySchema.infer

export const ZypperRepositorySchema = type({
  'baseUrl?': type('string').describe('Required. The location of the repository directory.'),
  'displayName?': type('string').describe('The display name of the repository.'),
  'gpgKeys?': type('string[]').describe('URIs of GPG keys.'),
  'id?': type('string').describe(
    'Required. A one word, unique name for this repository. This is the `repo id` in the zypper config file and also the `display_name` if `display_name` is omitted. This id is also used as the unique identifier when checking for guest policy conflicts.',
  ),
}).describe(
  'Represents a single Zypper package repository. This repository is added to a repo file that is stored at `/etc/zypp/repos.d/google_osconfig.repo`.',
)

export type ZypperRepository = typeof ZypperRepositorySchema.infer

export const PackageRepositorySchema = type({
  'apt?': AptRepositorySchema.describe('An Apt Repository.'),
  'goo?': GooRepositorySchema.describe('A Goo Repository.'),
  'yum?': YumRepositorySchema.describe('A Yum Repository.'),
  'zypper?': ZypperRepositorySchema.describe('A Zypper Repository.'),
}).describe('A package repository.')

export type PackageRepository = typeof PackageRepositorySchema.infer

export const EffectiveGuestPolicySourcedPackageRepositorySchema = type({
  'packageRepository?': PackageRepositorySchema.describe(
    'A software package repository to configure on the VM instance.',
  ),
  'source?': type('string').describe('Name of the guest policy providing this config.'),
}).describe('A guest policy package repository including its source.')

export type EffectiveGuestPolicySourcedPackageRepository =
  typeof EffectiveGuestPolicySourcedPackageRepositorySchema.infer

export const PackageSchema = type({
  'desiredState?': type(
    "'DESIRED_STATE_UNSPECIFIED' | 'INSTALLED' | 'UPDATED' | 'REMOVED'",
  ).describe(
    'The desired_state the agent should maintain for this package. The default is to ensure the package is installed.',
  ),
  'manager?': type("'MANAGER_UNSPECIFIED' | 'ANY' | 'APT' | 'YUM' | 'ZYPPER' | 'GOO'").describe(
    'Type of package manager that can be used to install this package. If a system does not have the package manager, the package is not installed or removed no error message is returned. By default, or if you specify `ANY`, the agent attempts to install and remove this package using the default package manager. This is useful when creating a policy that applies to different types of systems. The default behavior is ANY.',
  ),
  'name?': type('string').describe(
    'Required. The name of the package. A package is uniquely identified for conflict validation by checking the package name and the manager(s) that the package targets.',
  ),
}).describe(
  'Package is a reference to the software package to be installed or removed. The agent on the VM instance uses the system package manager to apply the config. These are the commands that the agent uses to install or remove packages. Apt install: `apt-get update && apt-get -y install package1 package2 package3` remove: `apt-get -y remove package1 package2 package3` Yum install: `yum -y install package1 package2 package3` remove: `yum -y remove package1 package2 package3` Zypper install: `zypper install package1 package2 package3` remove: `zypper rm package1 package2` Googet install: `googet -noconfirm install package1 package2 package3` remove: `googet -noconfirm remove package1 package2 package3`',
)

export type Package = typeof PackageSchema.infer

export const EffectiveGuestPolicySourcedPackageSchema = type({
  'package?': PackageSchema.describe('A software package to configure on the VM instance.'),
  'source?': type('string').describe('Name of the guest policy providing this config.'),
}).describe('A guest policy package including its source.')

export type EffectiveGuestPolicySourcedPackage =
  typeof EffectiveGuestPolicySourcedPackageSchema.infer

export const SoftwareRecipeArtifactGcsSchema = type({
  'bucket?': type('string').describe(
    'Bucket of the Google Cloud Storage object. Given an example URL: `https://storage.googleapis.com/my-bucket/foo/bar#1234567` this value would be `my-bucket`.',
  ),
  'generation?': type('string').describe(
    'Must be provided if allow_insecure is false. Generation number of the Google Cloud Storage object. `https://storage.googleapis.com/my-bucket/foo/bar#1234567` this value would be `1234567`.',
  ),
  'object?': type('string').describe(
    'Name of the Google Cloud Storage object. As specified [here] (https://cloud.google.com/storage/docs/naming#objectnames) Given an example URL: `https://storage.googleapis.com/my-bucket/foo/bar#1234567` this value would be `foo/bar`.',
  ),
}).describe('Specifies an artifact available as a Google Cloud Storage object.')

export type SoftwareRecipeArtifactGcs = typeof SoftwareRecipeArtifactGcsSchema.infer

export const SoftwareRecipeArtifactRemoteSchema = type({
  'checksum?': type('string').describe(
    "Must be provided if `allow_insecure` is `false`. SHA256 checksum in hex format, to compare to the checksum of the artifact. If the checksum is not empty and it doesn't match the artifact then the recipe installation fails before running any of the steps.",
  ),
  'uri?': type('string').describe(
    'URI from which to fetch the object. It should contain both the protocol and path following the format {protocol}://{location}.',
  ),
}).describe('Specifies an artifact available via some URI.')

export type SoftwareRecipeArtifactRemote = typeof SoftwareRecipeArtifactRemoteSchema.infer

export const SoftwareRecipeArtifactSchema = type({
  'allowInsecure?': type('boolean').describe(
    'Defaults to false. When false, recipes are subject to validations based on the artifact type: Remote: A checksum must be specified, and only protocols with transport-layer security are permitted. GCS: An object generation number must be specified.',
  ),
  'gcs?': SoftwareRecipeArtifactGcsSchema.describe('A Google Cloud Storage artifact.'),
  'id?': type('string').describe(
    'Required. Id of the artifact, which the installation and update steps of this recipe can reference. Artifacts in a recipe cannot have the same id.',
  ),
  'remote?': SoftwareRecipeArtifactRemoteSchema.describe('A generic remote artifact.'),
}).describe('Specifies a resource to be used in the recipe.')

export type SoftwareRecipeArtifact = typeof SoftwareRecipeArtifactSchema.infer

export const SoftwareRecipeStepExtractArchiveSchema = type({
  'artifactId?': type('string').describe(
    'Required. The id of the relevant artifact in the recipe.',
  ),
  'destination?': type('string').describe(
    'Directory to extract archive to. Defaults to `/` on Linux or `C:\\` on Windows.',
  ),
  'type?': type(
    "'ARCHIVE_TYPE_UNSPECIFIED' | 'TAR' | 'TAR_GZIP' | 'TAR_BZIP' | 'TAR_LZMA' | 'TAR_XZ' | 'ZIP'",
  ).describe('Required. The type of the archive to extract.'),
}).describe('Extracts an archive of the type specified in the specified directory.')

export type SoftwareRecipeStepExtractArchive = typeof SoftwareRecipeStepExtractArchiveSchema.infer

export const SoftwareRecipeStepInstallDpkgSchema = type({
  'artifactId?': type('string').describe(
    'Required. The id of the relevant artifact in the recipe.',
  ),
}).describe('Installs a deb via dpkg.')

export type SoftwareRecipeStepInstallDpkg = typeof SoftwareRecipeStepInstallDpkgSchema.infer

export const SoftwareRecipeStepCopyFileSchema = type({
  'artifactId?': type('string').describe(
    'Required. The id of the relevant artifact in the recipe.',
  ),
  'destination?': type('string').describe(
    'Required. The absolute path on the instance to put the file.',
  ),
  'overwrite?': type('boolean').describe(
    'Whether to allow this step to overwrite existing files. If this is false and the file already exists the file is not overwritten and the step is considered a success. Defaults to false.',
  ),
  'permissions?': type('string').describe(
    'Consists of three octal digits which represent, in order, the permissions of the owner, group, and other users for the file (similarly to the numeric mode used in the linux chmod utility). Each digit represents a three bit number with the 4 bit corresponding to the read permissions, the 2 bit corresponds to the write bit, and the one bit corresponds to the execute permission. Default behavior is 755. Below are some examples of permissions and their associated values: read, write, and execute: 7 read and execute: 5 read and write: 6 read only: 4',
  ),
}).describe('Copies the artifact to the specified path on the instance.')

export type SoftwareRecipeStepCopyFile = typeof SoftwareRecipeStepCopyFileSchema.infer

export const SoftwareRecipeStepExecFileSchema = type({
  'allowedExitCodes?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'Defaults to [0]. A list of possible return values that the program can return to indicate a success.',
    ),
  'args?': type('string[]').describe('Arguments to be passed to the provided executable.'),
  'artifactId?': type('string').describe('The id of the relevant artifact in the recipe.'),
  'localPath?': type('string').describe('The absolute path of the file on the local filesystem.'),
}).describe('Executes an artifact or local file.')

export type SoftwareRecipeStepExecFile = typeof SoftwareRecipeStepExecFileSchema.infer

export const SoftwareRecipeStepInstallMsiSchema = type({
  'allowedExitCodes?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'Return codes that indicate that the software installed or updated successfully. Behaviour defaults to [0]',
    ),
  'artifactId?': type('string').describe(
    'Required. The id of the relevant artifact in the recipe.',
  ),
  'flags?': type('string[]').describe(
    'The flags to use when installing the MSI defaults to ["/i"] (i.e. the install flag).',
  ),
}).describe('Installs an MSI file.')

export type SoftwareRecipeStepInstallMsi = typeof SoftwareRecipeStepInstallMsiSchema.infer

export const SoftwareRecipeStepInstallRpmSchema = type({
  'artifactId?': type('string').describe(
    'Required. The id of the relevant artifact in the recipe.',
  ),
}).describe('Installs an rpm file via the rpm utility.')

export type SoftwareRecipeStepInstallRpm = typeof SoftwareRecipeStepInstallRpmSchema.infer

export const SoftwareRecipeStepRunScriptSchema = type({
  'allowedExitCodes?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'Return codes that indicate that the software installed or updated successfully. Behaviour defaults to [0]',
    ),
  'interpreter?': type("'INTERPRETER_UNSPECIFIED' | 'SHELL' | 'POWERSHELL'").describe(
    'The script interpreter to use to run the script. If no interpreter is specified the script is executed directly, which likely only succeed for scripts with [shebang lines](https://en.wikipedia.org/wiki/Shebang_\\(Unix\\)).',
  ),
  'script?': type('string').describe('Required. The shell script to be executed.'),
}).describe('Runs a script through an interpreter.')

export type SoftwareRecipeStepRunScript = typeof SoftwareRecipeStepRunScriptSchema.infer

export const SoftwareRecipeStepSchema = type({
  'archiveExtraction?': SoftwareRecipeStepExtractArchiveSchema.describe(
    'Extracts an archive into the specified directory.',
  ),
  'dpkgInstallation?': SoftwareRecipeStepInstallDpkgSchema.describe(
    'Installs a deb file via dpkg.',
  ),
  'fileCopy?': SoftwareRecipeStepCopyFileSchema.describe('Copies a file onto the instance.'),
  'fileExec?': SoftwareRecipeStepExecFileSchema.describe('Executes an artifact or local file.'),
  'msiInstallation?': SoftwareRecipeStepInstallMsiSchema.describe('Installs an MSI file.'),
  'rpmInstallation?': SoftwareRecipeStepInstallRpmSchema.describe(
    'Installs an rpm file via the rpm utility.',
  ),
  'scriptRun?': SoftwareRecipeStepRunScriptSchema.describe('Runs commands in a shell.'),
}).describe('An action that can be taken as part of installing or updating a recipe.')

export type SoftwareRecipeStep = typeof SoftwareRecipeStepSchema.infer

export const SoftwareRecipeSchema = type({
  'artifacts?': type(SoftwareRecipeArtifactSchema)
    .array()
    .describe('Resources available to be used in the steps in the recipe.'),
  'desiredState?': type(
    "'DESIRED_STATE_UNSPECIFIED' | 'INSTALLED' | 'UPDATED' | 'REMOVED'",
  ).describe(
    "Default is INSTALLED. The desired state the agent should maintain for this recipe. INSTALLED: The software recipe is installed on the instance but won't be updated to new versions. UPDATED: The software recipe is installed on the instance. The recipe is updated to a higher version, if a higher version of the recipe is assigned to this instance. REMOVE: Remove is unsupported for software recipes and attempts to create or update a recipe to the REMOVE state is rejected.",
  ),
  'installSteps?': type(SoftwareRecipeStepSchema)
    .array()
    .describe(
      'Actions to be taken for installing this recipe. On failure it stops executing steps and does not attempt another installation. Any steps taken (including partially completed steps) are not rolled back.',
    ),
  'name?': type('string').describe(
    'Required. Unique identifier for the recipe. Only one recipe with a given name is installed on an instance. Names are also used to identify resources which helps to determine whether guest policies have conflicts. This means that requests to create multiple recipes with the same name and version are rejected since they could potentially have conflicting assignments.',
  ),
  'updateSteps?': type(SoftwareRecipeStepSchema)
    .array()
    .describe(
      'Actions to be taken for updating this recipe. On failure it stops executing steps and does not attempt another update for this recipe. Any steps taken (including partially completed steps) are not rolled back.',
    ),
  'version?': type('string').describe(
    'The version of this software recipe. Version can be up to 4 period separated numbers (e.g. 12.34.56.78).',
  ),
}).describe(
  'A software recipe is a set of instructions for installing and configuring a piece of software. It consists of a set of artifacts that are downloaded, and a set of steps that install, configure, and/or update the software. Recipes support installing and updating software from artifacts in the following formats: Zip archive, Tar archive, Windows MSI, Debian package, and RPM package. Additionally, recipes support executing a script (either defined in a file or directly in this api) in bash, sh, cmd, and powershell. Updating a software recipe If a recipe is assigned to an instance and there is a recipe with the same name but a lower version already installed and the assigned state of the recipe is `UPDATED`, then the recipe is updated to the new version. Script Working Directories Each script or execution step is run in its own temporary directory which is deleted after completing the step.',
)

export type SoftwareRecipe = typeof SoftwareRecipeSchema.infer

export const EffectiveGuestPolicySourcedSoftwareRecipeSchema = type({
  'softwareRecipe?': SoftwareRecipeSchema.describe(
    'A software recipe to configure on the VM instance.',
  ),
  'source?': type('string').describe('Name of the guest policy providing this config.'),
}).describe('A guest policy recipe including its source.')

export type EffectiveGuestPolicySourcedSoftwareRecipe =
  typeof EffectiveGuestPolicySourcedSoftwareRecipeSchema.infer

export const EffectiveGuestPolicySchema = type({
  'packageRepositories?': type(EffectiveGuestPolicySourcedPackageRepositorySchema)
    .array()
    .describe('List of package repository configurations assigned to the VM instance.'),
  'packages?': type(EffectiveGuestPolicySourcedPackageSchema)
    .array()
    .describe('List of package configurations assigned to the VM instance.'),
  'softwareRecipes?': type(EffectiveGuestPolicySourcedSoftwareRecipeSchema)
    .array()
    .describe('List of recipes assigned to the VM instance.'),
}).describe('The effective guest policy that applies to a VM instance.')

export type EffectiveGuestPolicy = typeof EffectiveGuestPolicySchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const GcsObjectSchema = type({
  'bucket?': type('string').describe('Required. Bucket of the Google Cloud Storage object.'),
  'generationNumber?': type('string').describe(
    'Required. Generation number of the Google Cloud Storage object. This is used to ensure that the ExecStep specified by this PatchJob does not change.',
  ),
  'object?': type('string').describe('Required. Name of the Google Cloud Storage object.'),
}).describe('Google Cloud Storage object representation.')

export type GcsObject = typeof GcsObjectSchema.infer

export const ExecStepConfigSchema = type({
  'allowedSuccessCodes?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'Defaults to [0]. A list of possible return values that the execution can return to indicate a success.',
    ),
  'gcsObject?': GcsObjectSchema.describe(
    'A Google Cloud Storage object containing the executable.',
  ),
  'interpreter?': type("'INTERPRETER_UNSPECIFIED' | 'NONE' | 'SHELL' | 'POWERSHELL'").describe(
    'The script interpreter to use to run the script. If no interpreter is specified the script will be executed directly, which will likely only succeed for scripts with [shebang lines] (https://en.wikipedia.org/wiki/Shebang_\\(Unix\\)).',
  ),
  'localPath?': type('string').describe('An absolute path to the executable on the VM.'),
}).describe('Common configurations for an ExecStep.')

export type ExecStepConfig = typeof ExecStepConfigSchema.infer

export const ExecStepSchema = type({
  'linuxExecStepConfig?': ExecStepConfigSchema.describe(
    'The ExecStepConfig for all Linux VMs targeted by the PatchJob.',
  ),
  'windowsExecStepConfig?': ExecStepConfigSchema.describe(
    'The ExecStepConfig for all Windows VMs targeted by the PatchJob.',
  ),
}).describe('A step that runs an executable for a PatchJob.')

export type ExecStep = typeof ExecStepSchema.infer

export const PatchInstanceFilterGroupLabelSchema = type({
  'labels?': type({ '[string]': 'string' }).describe(
    'Compute Engine instance labels that must be present for a VM instance to be targeted by this filter.',
  ),
}).describe(
  'Represents a group of VMs that can be identified as having all these labels, for example "env=prod and app=web".',
)

export type PatchInstanceFilterGroupLabel = typeof PatchInstanceFilterGroupLabelSchema.infer

export const PatchInstanceFilterSchema = type({
  'all?': type('boolean').describe(
    'Target all VM instances in the project. If true, no other criteria is permitted.',
  ),
  'groupLabels?': type(PatchInstanceFilterGroupLabelSchema)
    .array()
    .describe(
      'Targets VM instances matching at least one of these label sets. This allows targeting of disparate groups, for example "env=prod or env=staging".',
    ),
  'instanceNamePrefixes?': type('string[]').describe(
    'Targets VMs whose name starts with one of these prefixes. Similar to labels, this is another way to group VMs when targeting configs, for example prefix="prod-".',
  ),
  'instances?': type('string[]').describe(
    'Targets any of the VM instances specified. Instances are specified by their URI in the form `zones/[ZONE]/instances/[INSTANCE_NAME]`, `projects/[PROJECT_ID]/zones/[ZONE]/instances/[INSTANCE_NAME]`, or `https://www.googleapis.com/compute/v1/projects/[PROJECT_ID]/zones/[ZONE]/instances/[INSTANCE_NAME]`',
  ),
  'zones?': type('string[]').describe(
    'Targets VM instances in ANY of these zones. Leave empty to target VM instances in any zone.',
  ),
}).describe(
  'A filter to target VM instances for patching. The targeted VMs must meet all criteria specified. So if both labels and zones are specified, the patch job targets only VMs with those labels and in those zones.',
)

export type PatchInstanceFilter = typeof PatchInstanceFilterSchema.infer

export const GooSettingsSchema = type({}).describe(
  'Googet patching is performed by running `googet update`.',
)

export type GooSettings = typeof GooSettingsSchema.infer

export const WindowsUpdateSettingsSchema = type({
  'classifications?': type(
    "'CLASSIFICATION_UNSPECIFIED' | 'CRITICAL' | 'SECURITY' | 'DEFINITION' | 'DRIVER' | 'FEATURE_PACK' | 'SERVICE_PACK' | 'TOOL' | 'UPDATE_ROLLUP' | 'UPDATE'",
  )
    .array()
    .describe(
      'Only apply updates of these windows update classifications. If empty, all updates are applied.',
    ),
  'excludes?': type('string[]').describe('List of KBs to exclude from update.'),
  'exclusivePatches?': type('string[]').describe(
    'An exclusive list of kbs to be updated. These are the only patches that will be updated. This field must not be used with other patch configurations.',
  ),
}).describe('Windows patching is performed using the Windows Update Agent.')

export type WindowsUpdateSettings = typeof WindowsUpdateSettingsSchema.infer

export const YumSettingsSchema = type({
  'excludes?': type('string[]').describe(
    'List of packages to exclude from update. These packages are excluded by using the yum `--exclude` flag.',
  ),
  'exclusivePackages?': type('string[]').describe(
    'An exclusive list of packages to be updated. These are the only packages that will be updated. If these packages are not installed, they will be ignored. This field must not be specified with any other patch configuration fields.',
  ),
  'minimal?': type('boolean').describe('Will cause patch to run `yum update-minimal` instead.'),
  'security?': type('boolean').describe(
    'Adds the `--security` flag to `yum update`. Not supported on all platforms.',
  ),
}).describe(
  'Yum patching is performed by executing `yum update`. Additional options can be set to control how this is executed. Note that not all settings are supported on all platforms.',
)

export type YumSettings = typeof YumSettingsSchema.infer

export const ZypperSettingsSchema = type({
  'categories?': type('string[]').describe(
    'Install only patches with these categories. Common categories include security, recommended, and feature.',
  ),
  'excludes?': type('string[]').describe('List of patches to exclude from update.'),
  'exclusivePatches?': type('string[]').describe(
    "An exclusive list of patches to be updated. These are the only patches that will be installed using 'zypper patch patch:' command. This field must not be used with any other patch configuration fields.",
  ),
  'severities?': type('string[]').describe(
    'Install only patches with these severities. Common severities include critical, important, moderate, and low.',
  ),
  'withOptional?': type('boolean').describe('Adds the `--with-optional` flag to `zypper patch`.'),
  'withUpdate?': type('boolean').describe('Adds the `--with-update` flag, to `zypper patch`.'),
}).describe(
  'Zypper patching is performed by running `zypper patch`. See also https://en.opensuse.org/SDB:Zypper_manual.',
)

export type ZypperSettings = typeof ZypperSettingsSchema.infer

export const PatchConfigSchema = type({
  'apt?': AptSettingsSchema.describe(
    'Apt update settings. Use this setting to override the default `apt` patch rules.',
  ),
  'goo?': GooSettingsSchema.describe(
    'Goo update settings. Use this setting to override the default `goo` patch rules.',
  ),
  'migInstancesAllowed?': type('boolean').describe(
    'Allows the patch job to run on Managed instance groups (MIGs).',
  ),
  'postStep?': ExecStepSchema.describe('The `ExecStep` to run after the patch update.'),
  'preStep?': ExecStepSchema.describe('The `ExecStep` to run before the patch update.'),
  'rebootConfig?': type("'REBOOT_CONFIG_UNSPECIFIED' | 'DEFAULT' | 'ALWAYS' | 'NEVER'").describe(
    'Post-patch reboot settings.',
  ),
  'windowsUpdate?': WindowsUpdateSettingsSchema.describe(
    'Windows update settings. Use this override the default windows patch rules.',
  ),
  'yum?': YumSettingsSchema.describe(
    'Yum update settings. Use this setting to override the default `yum` patch rules.',
  ),
  'zypper?': ZypperSettingsSchema.describe(
    'Zypper update settings. Use this setting to override the default `zypper` patch rules.',
  ),
}).describe(
  'Patch configuration specifications. Contains details on how to apply the patch(es) to a VM instance.',
)

export type PatchConfig = typeof PatchConfigSchema.infer

export const FixedOrPercentSchema = type({
  'fixed?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies a fixed value.',
  ),
  'percent?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies the relative value defined as a percentage, which will be multiplied by a reference value.',
  ),
}).describe(
  'Message encapsulating a value that can be either absolute ("fixed") or relative ("percent") to a value.',
)

export type FixedOrPercent = typeof FixedOrPercentSchema.infer

export const PatchRolloutSchema = type({
  'disruptionBudget?': FixedOrPercentSchema.describe(
    'The maximum number (or percentage) of VMs per zone to disrupt at any given moment. The number of VMs calculated from multiplying the percentage by the total number of VMs in a zone is rounded up. During patching, a VM is considered disrupted from the time the agent is notified to begin until patching has completed. This disruption time includes the time to complete reboot and any post-patch steps. A VM contributes to the disruption budget if its patching operation fails either when applying the patches, running pre or post patch steps, or if it fails to respond with a success notification before timing out. VMs that are not running or do not have an active agent do not count toward this disruption budget. For zone-by-zone rollouts, if the disruption budget in a zone is exceeded, the patch job stops, because continuing to the next zone requires completion of the patch process in the previous zone. For example, if the disruption budget has a fixed value of `10`, and 8 VMs fail to patch in the current zone, the patch job continues to patch 2 VMs at a time until the zone is completed. When that zone is completed successfully, patching begins with 10 VMs at a time in the next zone. If 10 VMs in the next zone fail to patch, the patch job stops.',
  ),
  'mode?': type("'MODE_UNSPECIFIED' | 'ZONE_BY_ZONE' | 'CONCURRENT_ZONES'").describe(
    'Mode of the patch rollout.',
  ),
}).describe(
  'Patch rollout configuration specifications. Contains details on the concurrency control when applying patch(es) to all targeted VMs.',
)

export type PatchRollout = typeof PatchRolloutSchema.infer

export const ExecutePatchJobRequestSchema = type({
  'description?': type('string').describe(
    'Description of the patch job. Length of the description is limited to 1024 characters.',
  ),
  'displayName?': type('string').describe(
    'Display name for this patch job. This does not have to be unique.',
  ),
  'dryRun?': type('boolean').describe(
    'If this patch is a dry-run only, instances are contacted but will do nothing.',
  ),
  'duration?': type('string').describe(
    'Duration of the patch job. After the duration ends, the patch job times out.',
  ),
  'instanceFilter?': PatchInstanceFilterSchema.describe(
    'Required. Instances to patch, either explicitly or filtered by some criteria such as zone or labels.',
  ),
  'patchConfig?': PatchConfigSchema.describe(
    'Patch configuration being applied. If omitted, instances are patched using the default configurations.',
  ),
  'rollout?': PatchRolloutSchema.describe('Rollout strategy of the patch job.'),
}).describe('A request message to initiate patching across Compute Engine instances.')

export type ExecutePatchJobRequest = typeof ExecutePatchJobRequestSchema.infer

export const GoogleCloudOsconfigV1OSPolicyAssignmentOperationMetadataSchema = type({
  'apiMethod?': type("'API_METHOD_UNSPECIFIED' | 'CREATE' | 'UPDATE' | 'DELETE'").describe(
    'The OS policy assignment API method.',
  ),
  'osPolicyAssignment?': type('string').describe(
    'Reference to the `OSPolicyAssignment` API resource. Format: `projects/{project_number}/locations/{location}/osPolicyAssignments/{os_policy_assignment_id@revision_id}`',
  ),
  'rolloutStartTime?': type('string').describe('Rollout start time'),
  'rolloutState?': type(
    "'ROLLOUT_STATE_UNSPECIFIED' | 'IN_PROGRESS' | 'CANCELLING' | 'CANCELLED' | 'SUCCEEDED'",
  ).describe('State of the rollout'),
  'rolloutUpdateTime?': type('string').describe('Rollout update time'),
}).describe(
  'OS policy assignment operation metadata provided by OS policy assignment API methods that return long running operations.',
)

export type GoogleCloudOsconfigV1OSPolicyAssignmentOperationMetadata =
  typeof GoogleCloudOsconfigV1OSPolicyAssignmentOperationMetadataSchema.infer

export const GuestPolicySchema = type({
  'assignment?': AssignmentSchema.describe(
    'Required. Specifies the VM instances that are assigned to this policy. This allows you to target sets or groups of VM instances by different parameters such as labels, names, OS, or zones. If left empty, all VM instances underneath this policy are targeted. At the same level in the resource hierarchy (that is within a project), the service prevents the creation of multiple policies that conflict with each other. For more information, see how the service [handles assignment conflicts](/compute/docs/os-config-management/create-guest-policy#handle-conflicts).',
  ),
  'createTime?': type('string').describe('Output only. Time this guest policy was created.'),
  'description?': type('string').describe(
    'Description of the guest policy. Length of the description is limited to 1024 characters.',
  ),
  'etag?': type('string').describe(
    "The etag for this guest policy. If this is provided on update, it must match the server's etag.",
  ),
  'name?': type('string').describe(
    'Required. Unique name of the resource in this project using one of the following forms: `projects/{project_number}/guestPolicies/{guest_policy_id}`.',
  ),
  'packageRepositories?': type(PackageRepositorySchema)
    .array()
    .describe(
      'A list of package repositories to configure on the VM instance. This is done before any other configs are applied so they can use these repos. Package repositories are only configured if the corresponding package manager(s) are available.',
    ),
  'packages?': type(PackageSchema)
    .array()
    .describe('The software packages to be managed by this policy.'),
  'recipes?': type(SoftwareRecipeSchema)
    .array()
    .describe('A list of Recipes to install on the VM instance.'),
  'updateTime?': type('string').describe('Output only. Last time this guest policy was updated.'),
}).describe(
  'An OS Config resource representing a guest configuration policy. These policies represent the desired state for VM instance guest environments including packages to install or remove, package repository configurations, and software to install.',
)

export type GuestPolicy = typeof GuestPolicySchema.infer

export const ListGuestPoliciesResponseSchema = type({
  'guestPolicies?': type(GuestPolicySchema).array().describe('The list of GuestPolicies.'),
  'nextPageToken?': type('string').describe(
    'A pagination token that can be used to get the next page of guest policies.',
  ),
}).describe('A response message for listing guest policies.')

export type ListGuestPoliciesResponse = typeof ListGuestPoliciesResponseSchema.infer

export const OneTimeScheduleSchema = type({
  'executeTime?': type('string').describe('Required. The desired patch job execution time.'),
}).describe(
  'Sets the time for a one time patch deployment. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
)

export type OneTimeSchedule = typeof OneTimeScheduleSchema.infer

export const WeekDayOfMonthSchema = type({
  'dayOfWeek?': type(
    "'DAY_OF_WEEK_UNSPECIFIED' | 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'",
  ).describe('Required. A day of the week.'),
  'dayOffset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Represents the number of days before or after the given week day of month that the patch deployment is scheduled for. For example if `week_ordinal` and `day_of_week` values point to the second day of the month and this `day_offset` value is set to `3`, the patch deployment takes place three days after the second Tuesday of the month. If this value is negative, for example -5, the patches are deployed five days before before the second Tuesday of the month. Allowed values are in range [-30, 30].',
  ),
  'weekOrdinal?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. Week number in a month. 1-4 indicates the 1st to 4th week of the month. -1 indicates the last week of the month.',
  ),
}).describe('Represents one week day in a month. An example is "the 4th Sunday".')

export type WeekDayOfMonth = typeof WeekDayOfMonthSchema.infer

export const MonthlyScheduleSchema = type({
  'monthDay?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. One day of the month. 1-31 indicates the 1st to the 31st day. -1 indicates the last day of the month. Months without the target day will be skipped. For example, a schedule to run "every month on the 31st" will not run in February, April, June, etc.',
  ),
  'weekDayOfMonth?': WeekDayOfMonthSchema.describe('Required. Week day in a month.'),
}).describe(
  'Represents a monthly schedule. An example of a valid monthly schedule is "on the third Tuesday of the month" or "on the 15th of the month".',
)

export type MonthlySchedule = typeof MonthlyScheduleSchema.infer

export const TimeOfDaySchema = type({
  'hours?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
  ),
  'minutes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Minutes of hour of day. Must be from 0 to 59.',
  ),
  'nanos?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
  ),
  'seconds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
  ),
}).describe(
  'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
)

export type TimeOfDay = typeof TimeOfDaySchema.infer

export const TimeZoneSchema = type({
  'id?': type('string').describe('IANA Time Zone Database time zone, e.g. "America/New_York".'),
  'version?': type('string').describe(
    'Optional. IANA Time Zone Database version number, e.g. "2019a".',
  ),
}).describe(
  'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
)

export type TimeZone = typeof TimeZoneSchema.infer

export const WeeklyScheduleSchema = type({
  'dayOfWeek?': type(
    "'DAY_OF_WEEK_UNSPECIFIED' | 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'",
  ).describe('Required. Day of the week.'),
}).describe('Represents a weekly schedule.')

export type WeeklySchedule = typeof WeeklyScheduleSchema.infer

export const RecurringScheduleSchema = type({
  'endTime?': type('string').describe(
    'Optional. The end time at which a recurring patch deployment schedule is no longer active.',
  ),
  'frequency?': type("'FREQUENCY_UNSPECIFIED' | 'WEEKLY' | 'MONTHLY' | 'DAILY'").describe(
    'Required. The frequency unit of this recurring schedule.',
  ),
  'lastExecuteTime?': type('string').describe(
    'Output only. The time the last patch job ran successfully.',
  ),
  'monthly?': MonthlyScheduleSchema.describe('Required. Schedule with monthly executions.'),
  'nextExecuteTime?': type('string').describe(
    'Output only. The time the next patch job is scheduled to run.',
  ),
  'startTime?': type('string').describe(
    'Optional. The time that the recurring schedule becomes effective. Defaults to `create_time` of the patch deployment.',
  ),
  'timeOfDay?': TimeOfDaySchema.describe(
    'Required. Time of the day to run a recurring deployment.',
  ),
  'timeZone?': TimeZoneSchema.describe(
    'Required. Defines the time zone that `time_of_day` is relative to. The rules for daylight saving time are determined by the chosen time zone.',
  ),
  'weekly?': WeeklyScheduleSchema.describe('Required. Schedule with weekly executions.'),
}).describe('Sets the time for recurring patch deployments.')

export type RecurringSchedule = typeof RecurringScheduleSchema.infer

export const PatchDeploymentSchema = type({
  'createTime?': type('string').describe(
    'Output only. Time the patch deployment was created. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
  ),
  'description?': type('string').describe(
    'Optional. Description of the patch deployment. Length of the description is limited to 1024 characters.',
  ),
  'duration?': type('string').describe(
    'Optional. Duration of the patch. After the duration ends, the patch times out.',
  ),
  'instanceFilter?': PatchInstanceFilterSchema.describe('Required. VM instances to patch.'),
  'lastExecuteTime?': type('string').describe(
    'Output only. The last time a patch job was started by this deployment. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
  ),
  'name?': type('string').describe(
    'Unique name for the patch deployment resource in a project. The patch deployment name is in the form: `projects/{project_id}/patchDeployments/{patch_deployment_id}`. This field is ignored when you create a new patch deployment.',
  ),
  'oneTimeSchedule?': OneTimeScheduleSchema.describe('Required. Schedule a one-time execution.'),
  'patchConfig?': PatchConfigSchema.describe('Optional. Patch configuration that is applied.'),
  'recurringSchedule?': RecurringScheduleSchema.describe(
    'Required. Schedule recurring executions.',
  ),
  'rollout?': PatchRolloutSchema.describe('Optional. Rollout strategy of the patch job.'),
  'state?': type("'STATE_UNSPECIFIED' | 'ACTIVE' | 'PAUSED'").describe(
    'Output only. Current state of the patch deployment.',
  ),
  'updateTime?': type('string').describe(
    'Output only. Time the patch deployment was last updated. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
  ),
}).describe(
  'Patch deployments are configurations that individual patch jobs use to complete a patch. These configurations include instance filter, package repository settings, and a schedule. For more information about creating and managing patch deployments, see [Scheduling patch jobs](https://cloud.google.com/compute/docs/os-patch-management/schedule-patch-jobs).',
)

export type PatchDeployment = typeof PatchDeploymentSchema.infer

export const ListPatchDeploymentsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A pagination token that can be used to get the next page of patch deployments.',
  ),
  'patchDeployments?': type(PatchDeploymentSchema)
    .array()
    .describe('The list of patch deployments.'),
}).describe('A response message for listing patch deployments.')

export type ListPatchDeploymentsResponse = typeof ListPatchDeploymentsResponseSchema.infer

export const PatchJobInstanceDetailsSchema = type({
  'attemptCount?': type('string').describe(
    'The number of times the agent that the agent attempts to apply the patch.',
  ),
  'failureReason?': type('string').describe('If the patch fails, this field provides the reason.'),
  'instanceSystemId?': type('string').describe(
    'The unique identifier for the instance. This identifier is defined by the server.',
  ),
  'name?': type('string').describe(
    'The instance name in the form `projects/*/zones/*/instances/*`',
  ),
  'state?': type(
    "'PATCH_STATE_UNSPECIFIED' | 'PENDING' | 'INACTIVE' | 'NOTIFIED' | 'STARTED' | 'DOWNLOADING_PATCHES' | 'APPLYING_PATCHES' | 'REBOOTING' | 'SUCCEEDED' | 'SUCCEEDED_REBOOT_REQUIRED' | 'FAILED' | 'ACKED' | 'TIMED_OUT' | 'RUNNING_PRE_PATCH_STEP' | 'RUNNING_POST_PATCH_STEP' | 'NO_AGENT_DETECTED'",
  ).describe('Current state of instance patch.'),
}).describe(
  'Patch details for a VM instance. For more information about reviewing VM instance details, see [Listing all VM instance details for a specific patch job](https://cloud.google.com/compute/docs/os-patch-management/manage-patch-jobs#list-instance-details).',
)

export type PatchJobInstanceDetails = typeof PatchJobInstanceDetailsSchema.infer

export const ListPatchJobInstanceDetailsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A pagination token that can be used to get the next page of results.',
  ),
  'patchJobInstanceDetails?': type(PatchJobInstanceDetailsSchema)
    .array()
    .describe('A list of instance status.'),
}).describe('A response message for listing the instances details for a patch job.')

export type ListPatchJobInstanceDetailsResponse =
  typeof ListPatchJobInstanceDetailsResponseSchema.infer

export const PatchJobInstanceDetailsSummarySchema = type({
  'ackedInstanceCount?': type('string').describe(
    'Number of instances that have acked and will start shortly.',
  ),
  'applyingPatchesInstanceCount?': type('string').describe(
    'Number of instances that are applying patches.',
  ),
  'downloadingPatchesInstanceCount?': type('string').describe(
    'Number of instances that are downloading patches.',
  ),
  'failedInstanceCount?': type('string').describe('Number of instances that failed.'),
  'inactiveInstanceCount?': type('string').describe('Number of instances that are inactive.'),
  'noAgentDetectedInstanceCount?': type('string').describe(
    'Number of instances that do not appear to be running the agent. Check to ensure that the agent is installed, running, and able to communicate with the service.',
  ),
  'notifiedInstanceCount?': type('string').describe(
    'Number of instances notified about patch job.',
  ),
  'pendingInstanceCount?': type('string').describe('Number of instances pending patch job.'),
  'postPatchStepInstanceCount?': type('string').describe(
    'Number of instances that are running the post-patch step.',
  ),
  'prePatchStepInstanceCount?': type('string').describe(
    'Number of instances that are running the pre-patch step.',
  ),
  'rebootingInstanceCount?': type('string').describe('Number of instances rebooting.'),
  'startedInstanceCount?': type('string').describe('Number of instances that have started.'),
  'succeededInstanceCount?': type('string').describe(
    'Number of instances that have completed successfully.',
  ),
  'succeededRebootRequiredInstanceCount?': type('string').describe(
    'Number of instances that require reboot.',
  ),
  'timedOutInstanceCount?': type('string').describe(
    'Number of instances that exceeded the time out while applying the patch.',
  ),
}).describe(
  'A summary of the current patch state across all instances that this patch job affects. Contains counts of instances in different states. These states map to `InstancePatchState`. List patch job instance details to see the specific states of each instance.',
)

export type PatchJobInstanceDetailsSummary = typeof PatchJobInstanceDetailsSummarySchema.infer

export const PatchJobSchema = type({
  'createTime?': type('string').describe('Time this patch job was created.'),
  'description?': type('string').describe(
    'Description of the patch job. Length of the description is limited to 1024 characters.',
  ),
  'displayName?': type('string').describe(
    'Display name for this patch job. This is not a unique identifier.',
  ),
  'dryRun?': type('boolean').describe(
    'If this patch job is a dry run, the agent reports that it has finished without running any updates on the VM instance.',
  ),
  'duration?': type('string').describe(
    'Duration of the patch job. After the duration ends, the patch job times out.',
  ),
  'errorMessage?': type('string').describe(
    'If this patch job failed, this message provides information about the failure.',
  ),
  'instanceDetailsSummary?': PatchJobInstanceDetailsSummarySchema.describe(
    'Summary of instance details.',
  ),
  'instanceFilter?': PatchInstanceFilterSchema.describe('Instances to patch.'),
  'name?': type('string').describe(
    'Unique identifier for this patch job in the form `projects/*/patchJobs/*`',
  ),
  'patchConfig?': PatchConfigSchema.describe('Patch configuration being applied.'),
  'patchDeployment?': type('string').describe(
    'Output only. Name of the patch deployment that created this patch job.',
  ),
  'percentComplete?': type('number').describe(
    'Reflects the overall progress of the patch job in the range of 0.0 being no progress to 100.0 being complete.',
  ),
  'rollout?': PatchRolloutSchema.describe('Rollout strategy being applied.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'STARTED' | 'INSTANCE_LOOKUP' | 'PATCHING' | 'SUCCEEDED' | 'COMPLETED_WITH_ERRORS' | 'CANCELED' | 'TIMED_OUT'",
  ).describe('The current state of the PatchJob.'),
  'updateTime?': type('string').describe('Last time this patch job was updated.'),
}).describe(
  'A high level representation of a patch job that is either in progress or has completed. Instance details are not included in the job. To paginate through instance details, use `ListPatchJobInstanceDetails`. For more information about patch jobs, see [Creating patch jobs](https://cloud.google.com/compute/docs/os-patch-management/create-patch-job).',
)

export type PatchJob = typeof PatchJobSchema.infer

export const ListPatchJobsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A pagination token that can be used to get the next page of results.',
  ),
  'patchJobs?': type(PatchJobSchema).array().describe('The list of patch jobs.'),
}).describe('A response message for listing patch jobs.')

export type ListPatchJobsResponse = typeof ListPatchJobsResponseSchema.infer

export const LookupEffectiveGuestPolicyRequestSchema = type({
  'osArchitecture?': type('string').describe(
    'Architecture of OS running on the instance. The OS Config agent only provides this field for targeting if OS Inventory is enabled for that instance.',
  ),
  'osShortName?': type('string').describe(
    'Short name of the OS running on the instance. The OS Config agent only provides this field for targeting if OS Inventory is enabled for that instance.',
  ),
  'osVersion?': type('string').describe(
    'Version of the OS running on the instance. The OS Config agent only provides this field for targeting if OS Inventory is enabled for that VM instance.',
  ),
}).describe('A request message for getting the effective guest policy assigned to the instance.')

export type LookupEffectiveGuestPolicyRequest = typeof LookupEffectiveGuestPolicyRequestSchema.infer

export const OSPolicyAssignmentOperationMetadataSchema = type({
  'apiMethod?': type("'API_METHOD_UNSPECIFIED' | 'CREATE' | 'UPDATE' | 'DELETE'").describe(
    'The OS policy assignment API method.',
  ),
  'osPolicyAssignment?': type('string').describe(
    'Reference to the `OSPolicyAssignment` API resource. Format: `projects/{project_number}/locations/{location}/osPolicyAssignments/{os_policy_assignment_id@revision_id}`',
  ),
  'rolloutStartTime?': type('string').describe('Rollout start time'),
  'rolloutState?': type(
    "'ROLLOUT_STATE_UNSPECIFIED' | 'IN_PROGRESS' | 'CANCELLING' | 'CANCELLED' | 'SUCCEEDED'",
  ).describe('State of the rollout'),
  'rolloutUpdateTime?': type('string').describe('Rollout update time'),
}).describe(
  'OS policy assignment operation metadata provided by OS policy assignment API methods that return long running operations.',
)

export type OSPolicyAssignmentOperationMetadata =
  typeof OSPolicyAssignmentOperationMetadataSchema.infer

export const PausePatchDeploymentRequestSchema = type({}).describe(
  'A request message for pausing a patch deployment.',
)

export type PausePatchDeploymentRequest = typeof PausePatchDeploymentRequestSchema.infer

export const ResumePatchDeploymentRequestSchema = type({}).describe(
  'A request message for resuming a patch deployment.',
)

export type ResumePatchDeploymentRequest = typeof ResumePatchDeploymentRequestSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  param: { '~standard': type({ instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': LookupEffectiveGuestPolicyRequestSchema['~standard'] },
  response: { '~standard': EffectiveGuestPolicySchema['~standard'] },
})

export const getV1betaNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': PatchJobSchema['~standard'] },
})

export const deleteV1betaNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV1betaNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': PatchDeploymentSchema['~standard'] },
  response: { '~standard': PatchDeploymentSchema['~standard'] },
})

export const postV1betaNameCancelHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CancelPatchJobRequestSchema['~standard'] },
  response: { '~standard': PatchJobSchema['~standard'] },
})

export const postV1betaNamePauseHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': PausePatchDeploymentRequestSchema['~standard'] },
  response: { '~standard': PatchDeploymentSchema['~standard'] },
})

export const postV1betaNameResumeHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ResumePatchDeploymentRequestSchema['~standard'] },
  response: { '~standard': PatchDeploymentSchema['~standard'] },
})

export const getV1betaParentGuestPoliciesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListGuestPoliciesResponseSchema['~standard'] },
})

export const postV1betaParentGuestPoliciesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'guestPolicyId?': 'string',
    })['~standard'],
  },
  json: { '~standard': GuestPolicySchema['~standard'] },
  response: { '~standard': GuestPolicySchema['~standard'] },
})

export const getV1betaParentInstanceDetailsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListPatchJobInstanceDetailsResponseSchema['~standard'] },
})

export const getV1betaParentPatchDeploymentsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListPatchDeploymentsResponseSchema['~standard'] },
})

export const postV1betaParentPatchDeploymentsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'patchDeploymentId?': 'string',
    })['~standard'],
  },
  json: { '~standard': PatchDeploymentSchema['~standard'] },
  response: { '~standard': PatchDeploymentSchema['~standard'] },
})

export const getV1betaParentPatchJobsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListPatchJobsResponseSchema['~standard'] },
})

export const postV1betaParentPatchJobsExecuteHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ExecutePatchJobRequestSchema['~standard'] },
  response: { '~standard': PatchJobSchema['~standard'] },
})
