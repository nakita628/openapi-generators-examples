import { t } from 'elysia'

export const AptRepositorySchema = t.Object(
  {
    archiveType: t.Optional(
      t.UnionEnum(['ARCHIVE_TYPE_UNSPECIFIED', 'DEB', 'DEB_SRC'], {
        description: 'Type of archive files in this repository. The default behavior is DEB.',
        default: undefined,
      }),
    ),
    components: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. List of components for this repository. Must contain at least one item.',
      }),
    ),
    distribution: t.Optional(
      t.String({ description: 'Required. Distribution of this repository.' }),
    ),
    gpgKey: t.Optional(
      t.String({
        description:
          'URI of the key file for this repository. The agent maintains a keyring at `/etc/apt/trusted.gpg.d/osconfig_agent_managed.gpg` containing all the keys in any applied guest policy.',
      }),
    ),
    uri: t.Optional(t.String({ description: 'Required. URI for this repository.' })),
  },
  {
    description:
      'Represents a single Apt package repository. This repository is added to a repo file that is stored at `/etc/apt/sources.list.d/google_osconfig.list`.',
  },
)

export const AptSettingsSchema = t.Object(
  {
    excludes: t.Optional(
      t.Array(t.String(), {
        description: 'List of packages to exclude from update. These packages will be excluded',
      }),
    ),
    exclusivePackages: t.Optional(
      t.Array(t.String(), {
        description:
          'An exclusive list of packages to be updated. These are the only packages that will be updated. If these packages are not installed, they will be ignored. This field cannot be specified with any other patch configuration fields.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'DIST', 'UPGRADE'], {
        description:
          'By changing the type to DIST, the patching is performed using `apt-get dist-upgrade` instead.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Apt patching is completed by executing `apt-get update && apt-get upgrade`. Additional options can be set to control how this is executed.',
  },
)

export const AssignmentGroupLabelSchema = t.Object(
  {
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Google Compute Engine instance labels that must be present for an instance to be included in this assignment group.',
      }),
    ),
  },
  {
    description:
      'Represents a group of VM intances that can be identified as having all these labels, for example "env=prod and app=web".',
  },
)

export const AssignmentOsTypeSchema = t.Object(
  {
    osArchitecture: t.Optional(
      t.String({
        description:
          'Targets VM instances with OS Inventory enabled and having the following OS architecture.',
      }),
    ),
    osShortName: t.Optional(
      t.String({
        description:
          'Targets VM instances with OS Inventory enabled and having the following OS short name, for example "debian" or "windows".',
      }),
    ),
    osVersion: t.Optional(
      t.String({
        description:
          'Targets VM instances with OS Inventory enabled and having the following following OS version.',
      }),
    ),
  },
  { description: 'Defines the criteria for selecting VM Instances by OS type.' },
)

export const AssignmentSchema = t.Object(
  {
    groupLabels: t.Optional(
      t.Array(AssignmentGroupLabelSchema, {
        description:
          'Targets instances matching at least one of these label sets. This allows an assignment to target disparate groups, for example "env=prod or env=staging".',
      }),
    ),
    instanceNamePrefixes: t.Optional(
      t.Array(t.String(), {
        description:
          'Targets VM instances whose name starts with one of these prefixes. Like labels, this is another way to group VM instances when targeting configs, for example prefix="prod-". Only supported for project-level policies.',
      }),
    ),
    instances: t.Optional(
      t.Array(t.String(), {
        description:
          'Targets any of the instances specified. Instances are specified by their URI in the form `zones/[ZONE]/instances/[INSTANCE_NAME]`. Instance targeting is uncommon and is supported to facilitate the management of changes by the instance or to target specific VM instances for development and testing. Only supported for project-level policies and must reference instances within this project.',
      }),
    ),
    osTypes: t.Optional(
      t.Array(AssignmentOsTypeSchema, {
        description:
          'Targets VM instances matching at least one of the following OS types. VM instances must match all supplied criteria for a given OsType to be included.',
      }),
    ),
    zones: t.Optional(
      t.Array(t.String(), {
        description:
          'Targets instances in any of these zones. Leave empty to target instances in any zone. Zonal targeting is uncommon and is supported to facilitate the management of changes by zone.',
      }),
    ),
  },
  {
    description:
      'An assignment represents the group or groups of VM instances that the policy applies to. If an assignment is empty, it applies to all VM instances. Otherwise, the targeted VM instances must meet all the criteria specified. So if both labels and zones are specified, the policy applies to VM instances with those labels and in those zones.',
  },
)

export const CancelPatchJobRequestSchema = t.Object(
  {},
  { description: 'Message for canceling a patch job.' },
)

export const GooRepositorySchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Required. The name of the repository.' })),
    url: t.Optional(t.String({ description: 'Required. The url of the repository.' })),
  },
  {
    description:
      'Represents a Goo package repository. These is added to a repo file that is stored at C:/ProgramData/GooGet/repos/google_osconfig.repo.',
  },
)

export const YumRepositorySchema = t.Object(
  {
    baseUrl: t.Optional(
      t.String({ description: 'Required. The location of the repository directory.' }),
    ),
    displayName: t.Optional(t.String({ description: 'The display name of the repository.' })),
    gpgKeys: t.Optional(t.Array(t.String(), { description: 'URIs of GPG keys.' })),
    id: t.Optional(
      t.String({
        description:
          'Required. A one word, unique name for this repository. This is the `repo id` in the Yum config file and also the `display_name` if `display_name` is omitted. This id is also used as the unique identifier when checking for guest policy conflicts.',
      }),
    ),
  },
  {
    description:
      'Represents a single Yum package repository. This repository is added to a repo file that is stored at `/etc/yum.repos.d/google_osconfig.repo`.',
  },
)

export const ZypperRepositorySchema = t.Object(
  {
    baseUrl: t.Optional(
      t.String({ description: 'Required. The location of the repository directory.' }),
    ),
    displayName: t.Optional(t.String({ description: 'The display name of the repository.' })),
    gpgKeys: t.Optional(t.Array(t.String(), { description: 'URIs of GPG keys.' })),
    id: t.Optional(
      t.String({
        description:
          'Required. A one word, unique name for this repository. This is the `repo id` in the zypper config file and also the `display_name` if `display_name` is omitted. This id is also used as the unique identifier when checking for guest policy conflicts.',
      }),
    ),
  },
  {
    description:
      'Represents a single Zypper package repository. This repository is added to a repo file that is stored at `/etc/zypp/repos.d/google_osconfig.repo`.',
  },
)

export const PackageRepositorySchema = t.Object(
  {
    apt: t.Optional(AptRepositorySchema),
    goo: t.Optional(GooRepositorySchema),
    yum: t.Optional(YumRepositorySchema),
    zypper: t.Optional(ZypperRepositorySchema),
  },
  { description: 'A package repository.' },
)

export const EffectiveGuestPolicySourcedPackageRepositorySchema = t.Object(
  {
    packageRepository: t.Optional(PackageRepositorySchema),
    source: t.Optional(
      t.String({ description: 'Name of the guest policy providing this config.' }),
    ),
  },
  { description: 'A guest policy package repository including its source.' },
)

export const PackageSchema = t.Object(
  {
    desiredState: t.Optional(
      t.UnionEnum(['DESIRED_STATE_UNSPECIFIED', 'INSTALLED', 'UPDATED', 'REMOVED'], {
        description:
          'The desired_state the agent should maintain for this package. The default is to ensure the package is installed.',
        default: undefined,
      }),
    ),
    manager: t.Optional(
      t.UnionEnum(['MANAGER_UNSPECIFIED', 'ANY', 'APT', 'YUM', 'ZYPPER', 'GOO'], {
        description:
          'Type of package manager that can be used to install this package. If a system does not have the package manager, the package is not installed or removed no error message is returned. By default, or if you specify `ANY`, the agent attempts to install and remove this package using the default package manager. This is useful when creating a policy that applies to different types of systems. The default behavior is ANY.',
        default: undefined,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. The name of the package. A package is uniquely identified for conflict validation by checking the package name and the manager(s) that the package targets.',
      }),
    ),
  },
  {
    description:
      'Package is a reference to the software package to be installed or removed. The agent on the VM instance uses the system package manager to apply the config. These are the commands that the agent uses to install or remove packages. Apt install: `apt-get update && apt-get -y install package1 package2 package3` remove: `apt-get -y remove package1 package2 package3` Yum install: `yum -y install package1 package2 package3` remove: `yum -y remove package1 package2 package3` Zypper install: `zypper install package1 package2 package3` remove: `zypper rm package1 package2` Googet install: `googet -noconfirm install package1 package2 package3` remove: `googet -noconfirm remove package1 package2 package3`',
  },
)

export const EffectiveGuestPolicySourcedPackageSchema = t.Object(
  {
    package: t.Optional(PackageSchema),
    source: t.Optional(
      t.String({ description: 'Name of the guest policy providing this config.' }),
    ),
  },
  { description: 'A guest policy package including its source.' },
)

export const SoftwareRecipeArtifactGcsSchema = t.Object(
  {
    bucket: t.Optional(
      t.String({
        description:
          'Bucket of the Google Cloud Storage object. Given an example URL: `https://storage.googleapis.com/my-bucket/foo/bar#1234567` this value would be `my-bucket`.',
      }),
    ),
    generation: t.Optional(
      t.String({
        description:
          'Must be provided if allow_insecure is false. Generation number of the Google Cloud Storage object. `https://storage.googleapis.com/my-bucket/foo/bar#1234567` this value would be `1234567`.',
      }),
    ),
    object: t.Optional(
      t.String({
        description:
          'Name of the Google Cloud Storage object. As specified [here] (https://cloud.google.com/storage/docs/naming#objectnames) Given an example URL: `https://storage.googleapis.com/my-bucket/foo/bar#1234567` this value would be `foo/bar`.',
      }),
    ),
  },
  { description: 'Specifies an artifact available as a Google Cloud Storage object.' },
)

export const SoftwareRecipeArtifactRemoteSchema = t.Object(
  {
    checksum: t.Optional(
      t.String({
        description:
          "Must be provided if `allow_insecure` is `false`. SHA256 checksum in hex format, to compare to the checksum of the artifact. If the checksum is not empty and it doesn't match the artifact then the recipe installation fails before running any of the steps.",
      }),
    ),
    uri: t.Optional(
      t.String({
        description:
          'URI from which to fetch the object. It should contain both the protocol and path following the format {protocol}://{location}.',
      }),
    ),
  },
  { description: 'Specifies an artifact available via some URI.' },
)

export const SoftwareRecipeArtifactSchema = t.Object(
  {
    allowInsecure: t.Optional(
      t.Boolean({
        description:
          'Defaults to false. When false, recipes are subject to validations based on the artifact type: Remote: A checksum must be specified, and only protocols with transport-layer security are permitted. GCS: An object generation number must be specified.',
      }),
    ),
    gcs: t.Optional(SoftwareRecipeArtifactGcsSchema),
    id: t.Optional(
      t.String({
        description:
          'Required. Id of the artifact, which the installation and update steps of this recipe can reference. Artifacts in a recipe cannot have the same id.',
      }),
    ),
    remote: t.Optional(SoftwareRecipeArtifactRemoteSchema),
  },
  { description: 'Specifies a resource to be used in the recipe.' },
)

export const SoftwareRecipeStepExtractArchiveSchema = t.Object(
  {
    artifactId: t.Optional(
      t.String({ description: 'Required. The id of the relevant artifact in the recipe.' }),
    ),
    destination: t.Optional(
      t.String({
        description:
          'Directory to extract archive to. Defaults to `/` on Linux or `C:\\` on Windows.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        ['ARCHIVE_TYPE_UNSPECIFIED', 'TAR', 'TAR_GZIP', 'TAR_BZIP', 'TAR_LZMA', 'TAR_XZ', 'ZIP'],
        { description: 'Required. The type of the archive to extract.', default: undefined },
      ),
    ),
  },
  { description: 'Extracts an archive of the type specified in the specified directory.' },
)

export const SoftwareRecipeStepInstallDpkgSchema = t.Object(
  {
    artifactId: t.Optional(
      t.String({ description: 'Required. The id of the relevant artifact in the recipe.' }),
    ),
  },
  { description: 'Installs a deb via dpkg.' },
)

export const SoftwareRecipeStepCopyFileSchema = t.Object(
  {
    artifactId: t.Optional(
      t.String({ description: 'Required. The id of the relevant artifact in the recipe.' }),
    ),
    destination: t.Optional(
      t.String({ description: 'Required. The absolute path on the instance to put the file.' }),
    ),
    overwrite: t.Optional(
      t.Boolean({
        description:
          'Whether to allow this step to overwrite existing files. If this is false and the file already exists the file is not overwritten and the step is considered a success. Defaults to false.',
      }),
    ),
    permissions: t.Optional(
      t.String({
        description:
          'Consists of three octal digits which represent, in order, the permissions of the owner, group, and other users for the file (similarly to the numeric mode used in the linux chmod utility). Each digit represents a three bit number with the 4 bit corresponding to the read permissions, the 2 bit corresponds to the write bit, and the one bit corresponds to the execute permission. Default behavior is 755. Below are some examples of permissions and their associated values: read, write, and execute: 7 read and execute: 5 read and write: 6 read only: 4',
      }),
    ),
  },
  { description: 'Copies the artifact to the specified path on the instance.' },
)

export const SoftwareRecipeStepExecFileSchema = t.Object(
  {
    allowedExitCodes: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'Defaults to [0]. A list of possible return values that the program can return to indicate a success.',
      }),
    ),
    args: t.Optional(
      t.Array(t.String(), { description: 'Arguments to be passed to the provided executable.' }),
    ),
    artifactId: t.Optional(
      t.String({ description: 'The id of the relevant artifact in the recipe.' }),
    ),
    localPath: t.Optional(
      t.String({ description: 'The absolute path of the file on the local filesystem.' }),
    ),
  },
  { description: 'Executes an artifact or local file.' },
)

export const SoftwareRecipeStepInstallMsiSchema = t.Object(
  {
    allowedExitCodes: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'Return codes that indicate that the software installed or updated successfully. Behaviour defaults to [0]',
      }),
    ),
    artifactId: t.Optional(
      t.String({ description: 'Required. The id of the relevant artifact in the recipe.' }),
    ),
    flags: t.Optional(
      t.Array(t.String(), {
        description:
          'The flags to use when installing the MSI defaults to ["/i"] (i.e. the install flag).',
      }),
    ),
  },
  { description: 'Installs an MSI file.' },
)

export const SoftwareRecipeStepInstallRpmSchema = t.Object(
  {
    artifactId: t.Optional(
      t.String({ description: 'Required. The id of the relevant artifact in the recipe.' }),
    ),
  },
  { description: 'Installs an rpm file via the rpm utility.' },
)

export const SoftwareRecipeStepRunScriptSchema = t.Object(
  {
    allowedExitCodes: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'Return codes that indicate that the software installed or updated successfully. Behaviour defaults to [0]',
      }),
    ),
    interpreter: t.Optional(
      t.UnionEnum(['INTERPRETER_UNSPECIFIED', 'SHELL', 'POWERSHELL'], {
        description:
          'The script interpreter to use to run the script. If no interpreter is specified the script is executed directly, which likely only succeed for scripts with [shebang lines](https://en.wikipedia.org/wiki/Shebang_\\(Unix\\)).',
        default: undefined,
      }),
    ),
    script: t.Optional(t.String({ description: 'Required. The shell script to be executed.' })),
  },
  { description: 'Runs a script through an interpreter.' },
)

export const SoftwareRecipeStepSchema = t.Object(
  {
    archiveExtraction: t.Optional(SoftwareRecipeStepExtractArchiveSchema),
    dpkgInstallation: t.Optional(SoftwareRecipeStepInstallDpkgSchema),
    fileCopy: t.Optional(SoftwareRecipeStepCopyFileSchema),
    fileExec: t.Optional(SoftwareRecipeStepExecFileSchema),
    msiInstallation: t.Optional(SoftwareRecipeStepInstallMsiSchema),
    rpmInstallation: t.Optional(SoftwareRecipeStepInstallRpmSchema),
    scriptRun: t.Optional(SoftwareRecipeStepRunScriptSchema),
  },
  { description: 'An action that can be taken as part of installing or updating a recipe.' },
)

export const SoftwareRecipeSchema = t.Object(
  {
    artifacts: t.Optional(
      t.Array(SoftwareRecipeArtifactSchema, {
        description: 'Resources available to be used in the steps in the recipe.',
      }),
    ),
    desiredState: t.Optional(
      t.UnionEnum(['DESIRED_STATE_UNSPECIFIED', 'INSTALLED', 'UPDATED', 'REMOVED'], {
        description:
          "Default is INSTALLED. The desired state the agent should maintain for this recipe. INSTALLED: The software recipe is installed on the instance but won't be updated to new versions. UPDATED: The software recipe is installed on the instance. The recipe is updated to a higher version, if a higher version of the recipe is assigned to this instance. REMOVE: Remove is unsupported for software recipes and attempts to create or update a recipe to the REMOVE state is rejected.",
        default: undefined,
      }),
    ),
    installSteps: t.Optional(
      t.Array(SoftwareRecipeStepSchema, {
        description:
          'Actions to be taken for installing this recipe. On failure it stops executing steps and does not attempt another installation. Any steps taken (including partially completed steps) are not rolled back.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. Unique identifier for the recipe. Only one recipe with a given name is installed on an instance. Names are also used to identify resources which helps to determine whether guest policies have conflicts. This means that requests to create multiple recipes with the same name and version are rejected since they could potentially have conflicting assignments.',
      }),
    ),
    updateSteps: t.Optional(
      t.Array(SoftwareRecipeStepSchema, {
        description:
          'Actions to be taken for updating this recipe. On failure it stops executing steps and does not attempt another update for this recipe. Any steps taken (including partially completed steps) are not rolled back.',
      }),
    ),
    version: t.Optional(
      t.String({
        description:
          'The version of this software recipe. Version can be up to 4 period separated numbers (e.g. 12.34.56.78).',
      }),
    ),
  },
  {
    description:
      'A software recipe is a set of instructions for installing and configuring a piece of software. It consists of a set of artifacts that are downloaded, and a set of steps that install, configure, and/or update the software. Recipes support installing and updating software from artifacts in the following formats: Zip archive, Tar archive, Windows MSI, Debian package, and RPM package. Additionally, recipes support executing a script (either defined in a file or directly in this api) in bash, sh, cmd, and powershell. Updating a software recipe If a recipe is assigned to an instance and there is a recipe with the same name but a lower version already installed and the assigned state of the recipe is `UPDATED`, then the recipe is updated to the new version. Script Working Directories Each script or execution step is run in its own temporary directory which is deleted after completing the step.',
  },
)

export const EffectiveGuestPolicySourcedSoftwareRecipeSchema = t.Object(
  {
    softwareRecipe: t.Optional(SoftwareRecipeSchema),
    source: t.Optional(
      t.String({ description: 'Name of the guest policy providing this config.' }),
    ),
  },
  { description: 'A guest policy recipe including its source.' },
)

export const EffectiveGuestPolicySchema = t.Object(
  {
    packageRepositories: t.Optional(
      t.Array(EffectiveGuestPolicySourcedPackageRepositorySchema, {
        description: 'List of package repository configurations assigned to the VM instance.',
      }),
    ),
    packages: t.Optional(
      t.Array(EffectiveGuestPolicySourcedPackageSchema, {
        description: 'List of package configurations assigned to the VM instance.',
      }),
    ),
    softwareRecipes: t.Optional(
      t.Array(EffectiveGuestPolicySourcedSoftwareRecipeSchema, {
        description: 'List of recipes assigned to the VM instance.',
      }),
    ),
  },
  { description: 'The effective guest policy that applies to a VM instance.' },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const GcsObjectSchema = t.Object(
  {
    bucket: t.Optional(
      t.String({ description: 'Required. Bucket of the Google Cloud Storage object.' }),
    ),
    generationNumber: t.Optional(
      t.String({
        description:
          'Required. Generation number of the Google Cloud Storage object. This is used to ensure that the ExecStep specified by this PatchJob does not change.',
      }),
    ),
    object: t.Optional(
      t.String({ description: 'Required. Name of the Google Cloud Storage object.' }),
    ),
  },
  { description: 'Google Cloud Storage object representation.' },
)

export const ExecStepConfigSchema = t.Object(
  {
    allowedSuccessCodes: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'Defaults to [0]. A list of possible return values that the execution can return to indicate a success.',
      }),
    ),
    gcsObject: t.Optional(GcsObjectSchema),
    interpreter: t.Optional(
      t.UnionEnum(['INTERPRETER_UNSPECIFIED', 'NONE', 'SHELL', 'POWERSHELL'], {
        description:
          'The script interpreter to use to run the script. If no interpreter is specified the script will be executed directly, which will likely only succeed for scripts with [shebang lines] (https://en.wikipedia.org/wiki/Shebang_\\(Unix\\)).',
        default: undefined,
      }),
    ),
    localPath: t.Optional(
      t.String({ description: 'An absolute path to the executable on the VM.' }),
    ),
  },
  { description: 'Common configurations for an ExecStep.' },
)

export const ExecStepSchema = t.Object(
  {
    linuxExecStepConfig: t.Optional(ExecStepConfigSchema),
    windowsExecStepConfig: t.Optional(ExecStepConfigSchema),
  },
  { description: 'A step that runs an executable for a PatchJob.' },
)

export const PatchInstanceFilterGroupLabelSchema = t.Object(
  {
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Compute Engine instance labels that must be present for a VM instance to be targeted by this filter.',
      }),
    ),
  },
  {
    description:
      'Represents a group of VMs that can be identified as having all these labels, for example "env=prod and app=web".',
  },
)

export const PatchInstanceFilterSchema = t.Object(
  {
    all: t.Optional(
      t.Boolean({
        description:
          'Target all VM instances in the project. If true, no other criteria is permitted.',
      }),
    ),
    groupLabels: t.Optional(
      t.Array(PatchInstanceFilterGroupLabelSchema, {
        description:
          'Targets VM instances matching at least one of these label sets. This allows targeting of disparate groups, for example "env=prod or env=staging".',
      }),
    ),
    instanceNamePrefixes: t.Optional(
      t.Array(t.String(), {
        description:
          'Targets VMs whose name starts with one of these prefixes. Similar to labels, this is another way to group VMs when targeting configs, for example prefix="prod-".',
      }),
    ),
    instances: t.Optional(
      t.Array(t.String(), {
        description:
          'Targets any of the VM instances specified. Instances are specified by their URI in the form `zones/[ZONE]/instances/[INSTANCE_NAME]`, `projects/[PROJECT_ID]/zones/[ZONE]/instances/[INSTANCE_NAME]`, or `https://www.googleapis.com/compute/v1/projects/[PROJECT_ID]/zones/[ZONE]/instances/[INSTANCE_NAME]`',
      }),
    ),
    zones: t.Optional(
      t.Array(t.String(), {
        description:
          'Targets VM instances in ANY of these zones. Leave empty to target VM instances in any zone.',
      }),
    ),
  },
  {
    description:
      'A filter to target VM instances for patching. The targeted VMs must meet all criteria specified. So if both labels and zones are specified, the patch job targets only VMs with those labels and in those zones.',
  },
)

export const GooSettingsSchema = t.Object(
  {},
  { description: 'Googet patching is performed by running `googet update`.' },
)

export const WindowsUpdateSettingsSchema = t.Object(
  {
    classifications: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        {
          description:
            'Only apply updates of these windows update classifications. If empty, all updates are applied.',
        },
      ),
    ),
    excludes: t.Optional(
      t.Array(t.String(), { description: 'List of KBs to exclude from update.' }),
    ),
    exclusivePatches: t.Optional(
      t.Array(t.String(), {
        description:
          'An exclusive list of kbs to be updated. These are the only patches that will be updated. This field must not be used with other patch configurations.',
      }),
    ),
  },
  { description: 'Windows patching is performed using the Windows Update Agent.' },
)

export const YumSettingsSchema = t.Object(
  {
    excludes: t.Optional(
      t.Array(t.String(), {
        description:
          'List of packages to exclude from update. These packages are excluded by using the yum `--exclude` flag.',
      }),
    ),
    exclusivePackages: t.Optional(
      t.Array(t.String(), {
        description:
          'An exclusive list of packages to be updated. These are the only packages that will be updated. If these packages are not installed, they will be ignored. This field must not be specified with any other patch configuration fields.',
      }),
    ),
    minimal: t.Optional(
      t.Boolean({ description: 'Will cause patch to run `yum update-minimal` instead.' }),
    ),
    security: t.Optional(
      t.Boolean({
        description: 'Adds the `--security` flag to `yum update`. Not supported on all platforms.',
      }),
    ),
  },
  {
    description:
      'Yum patching is performed by executing `yum update`. Additional options can be set to control how this is executed. Note that not all settings are supported on all platforms.',
  },
)

export const ZypperSettingsSchema = t.Object(
  {
    categories: t.Optional(
      t.Array(t.String(), {
        description:
          'Install only patches with these categories. Common categories include security, recommended, and feature.',
      }),
    ),
    excludes: t.Optional(
      t.Array(t.String(), { description: 'List of patches to exclude from update.' }),
    ),
    exclusivePatches: t.Optional(
      t.Array(t.String(), {
        description:
          "An exclusive list of patches to be updated. These are the only patches that will be installed using 'zypper patch patch:' command. This field must not be used with any other patch configuration fields.",
      }),
    ),
    severities: t.Optional(
      t.Array(t.String(), {
        description:
          'Install only patches with these severities. Common severities include critical, important, moderate, and low.',
      }),
    ),
    withOptional: t.Optional(
      t.Boolean({ description: 'Adds the `--with-optional` flag to `zypper patch`.' }),
    ),
    withUpdate: t.Optional(
      t.Boolean({ description: 'Adds the `--with-update` flag, to `zypper patch`.' }),
    ),
  },
  {
    description:
      'Zypper patching is performed by running `zypper patch`. See also https://en.opensuse.org/SDB:Zypper_manual.',
  },
)

export const PatchConfigSchema = t.Object(
  {
    apt: t.Optional(AptSettingsSchema),
    goo: t.Optional(GooSettingsSchema),
    migInstancesAllowed: t.Optional(
      t.Boolean({ description: 'Allows the patch job to run on Managed instance groups (MIGs).' }),
    ),
    postStep: t.Optional(ExecStepSchema),
    preStep: t.Optional(ExecStepSchema),
    rebootConfig: t.Optional(
      t.UnionEnum(['REBOOT_CONFIG_UNSPECIFIED', 'DEFAULT', 'ALWAYS', 'NEVER'], {
        description: 'Post-patch reboot settings.',
        default: undefined,
      }),
    ),
    windowsUpdate: t.Optional(WindowsUpdateSettingsSchema),
    yum: t.Optional(YumSettingsSchema),
    zypper: t.Optional(ZypperSettingsSchema),
  },
  {
    description:
      'Patch configuration specifications. Contains details on how to apply the patch(es) to a VM instance.',
  },
)

export const FixedOrPercentSchema = t.Object(
  {
    fixed: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Specifies a fixed value.',
      }),
    ),
    percent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Specifies the relative value defined as a percentage, which will be multiplied by a reference value.',
      }),
    ),
  },
  {
    description:
      'Message encapsulating a value that can be either absolute ("fixed") or relative ("percent") to a value.',
  },
)

export const PatchRolloutSchema = t.Object(
  {
    disruptionBudget: t.Optional(FixedOrPercentSchema),
    mode: t.Optional(
      t.UnionEnum(['MODE_UNSPECIFIED', 'ZONE_BY_ZONE', 'CONCURRENT_ZONES'], {
        description: 'Mode of the patch rollout.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Patch rollout configuration specifications. Contains details on the concurrency control when applying patch(es) to all targeted VMs.',
  },
)

export const ExecutePatchJobRequestSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Description of the patch job. Length of the description is limited to 1024 characters.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description: 'Display name for this patch job. This does not have to be unique.',
      }),
    ),
    dryRun: t.Optional(
      t.Boolean({
        description:
          'If this patch is a dry-run only, instances are contacted but will do nothing.',
      }),
    ),
    duration: t.Optional(
      t.String({
        description: 'Duration of the patch job. After the duration ends, the patch job times out.',
      }),
    ),
    instanceFilter: t.Optional(PatchInstanceFilterSchema),
    patchConfig: t.Optional(PatchConfigSchema),
    rollout: t.Optional(PatchRolloutSchema),
  },
  { description: 'A request message to initiate patching across Compute Engine instances.' },
)

export const GoogleCloudOsconfigV1OSPolicyAssignmentOperationMetadataSchema = t.Object(
  {
    apiMethod: t.Optional(
      t.UnionEnum(['API_METHOD_UNSPECIFIED', 'CREATE', 'UPDATE', 'DELETE'], {
        description: 'The OS policy assignment API method.',
        default: undefined,
      }),
    ),
    osPolicyAssignment: t.Optional(
      t.String({
        description:
          'Reference to the `OSPolicyAssignment` API resource. Format: `projects/{project_number}/locations/{location}/osPolicyAssignments/{os_policy_assignment_id@revision_id}`',
      }),
    ),
    rolloutStartTime: t.Optional(t.String({ description: 'Rollout start time' })),
    rolloutState: t.Optional(
      t.UnionEnum(
        ['ROLLOUT_STATE_UNSPECIFIED', 'IN_PROGRESS', 'CANCELLING', 'CANCELLED', 'SUCCEEDED'],
        { description: 'State of the rollout', default: undefined },
      ),
    ),
    rolloutUpdateTime: t.Optional(t.String({ description: 'Rollout update time' })),
  },
  {
    description:
      'OS policy assignment operation metadata provided by OS policy assignment API methods that return long running operations.',
  },
)

export const GuestPolicySchema = t.Object(
  {
    assignment: t.Optional(AssignmentSchema),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Time this guest policy was created.', readOnly: true }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Description of the guest policy. Length of the description is limited to 1024 characters.',
      }),
    ),
    etag: t.Optional(
      t.String({
        description:
          "The etag for this guest policy. If this is provided on update, it must match the server's etag.",
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. Unique name of the resource in this project using one of the following forms: `projects/{project_number}/guestPolicies/{guest_policy_id}`.',
      }),
    ),
    packageRepositories: t.Optional(
      t.Array(PackageRepositorySchema, {
        description:
          'A list of package repositories to configure on the VM instance. This is done before any other configs are applied so they can use these repos. Package repositories are only configured if the corresponding package manager(s) are available.',
      }),
    ),
    packages: t.Optional(
      t.Array(PackageSchema, {
        description: 'The software packages to be managed by this policy.',
      }),
    ),
    recipes: t.Optional(
      t.Array(SoftwareRecipeSchema, {
        description: 'A list of Recipes to install on the VM instance.',
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Last time this guest policy was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'An OS Config resource representing a guest configuration policy. These policies represent the desired state for VM instance guest environments including packages to install or remove, package repository configurations, and software to install.',
  },
)

export const ListGuestPoliciesResponseSchema = t.Object(
  {
    guestPolicies: t.Optional(
      t.Array(GuestPolicySchema, { description: 'The list of GuestPolicies.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description: 'A pagination token that can be used to get the next page of guest policies.',
      }),
    ),
  },
  { description: 'A response message for listing guest policies.' },
)

export const OneTimeScheduleSchema = t.Object(
  {
    executeTime: t.Optional(
      t.String({ description: 'Required. The desired patch job execution time.' }),
    ),
  },
  {
    description:
      'Sets the time for a one time patch deployment. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
  },
)

export const WeekDayOfMonthSchema = t.Object(
  {
    dayOfWeek: t.Optional(
      t.UnionEnum(
        [
          'DAY_OF_WEEK_UNSPECIFIED',
          'MONDAY',
          'TUESDAY',
          'WEDNESDAY',
          'THURSDAY',
          'FRIDAY',
          'SATURDAY',
          'SUNDAY',
        ],
        { description: 'Required. A day of the week.', default: undefined },
      ),
    ),
    dayOffset: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Represents the number of days before or after the given week day of month that the patch deployment is scheduled for. For example if `week_ordinal` and `day_of_week` values point to the second day of the month and this `day_offset` value is set to `3`, the patch deployment takes place three days after the second Tuesday of the month. If this value is negative, for example -5, the patches are deployed five days before before the second Tuesday of the month. Allowed values are in range [-30, 30].',
      }),
    ),
    weekOrdinal: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Required. Week number in a month. 1-4 indicates the 1st to 4th week of the month. -1 indicates the last week of the month.',
      }),
    ),
  },
  { description: 'Represents one week day in a month. An example is "the 4th Sunday".' },
)

export const MonthlyScheduleSchema = t.Object(
  {
    monthDay: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Required. One day of the month. 1-31 indicates the 1st to the 31st day. -1 indicates the last day of the month. Months without the target day will be skipped. For example, a schedule to run "every month on the 31st" will not run in February, April, June, etc.',
      }),
    ),
    weekDayOfMonth: t.Optional(WeekDayOfMonthSchema),
  },
  {
    description:
      'Represents a monthly schedule. An example of a valid monthly schedule is "on the third Tuesday of the month" or "on the 15th of the month".',
  },
)

export const TimeOfDaySchema = t.Object(
  {
    hours: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      }),
    ),
    minutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minutes of hour of day. Must be from 0 to 59.',
      }),
    ),
    nanos: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
      }),
    ),
    seconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
      }),
    ),
  },
  {
    description:
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  },
)

export const TimeZoneSchema = t.Object(
  {
    id: t.Optional(
      t.String({ description: 'IANA Time Zone Database time zone, e.g. "America/New_York".' }),
    ),
    version: t.Optional(
      t.String({ description: 'Optional. IANA Time Zone Database version number, e.g. "2019a".' }),
    ),
  },
  {
    description:
      'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
  },
)

export const WeeklyScheduleSchema = t.Object(
  {
    dayOfWeek: t.Optional(
      t.UnionEnum(
        [
          'DAY_OF_WEEK_UNSPECIFIED',
          'MONDAY',
          'TUESDAY',
          'WEDNESDAY',
          'THURSDAY',
          'FRIDAY',
          'SATURDAY',
          'SUNDAY',
        ],
        { description: 'Required. Day of the week.', default: undefined },
      ),
    ),
  },
  { description: 'Represents a weekly schedule.' },
)

export const RecurringScheduleSchema = t.Object(
  {
    endTime: t.Optional(
      t.String({
        description:
          'Optional. The end time at which a recurring patch deployment schedule is no longer active.',
      }),
    ),
    frequency: t.Optional(
      t.UnionEnum(['FREQUENCY_UNSPECIFIED', 'WEEKLY', 'MONTHLY', 'DAILY'], {
        description: 'Required. The frequency unit of this recurring schedule.',
        default: undefined,
      }),
    ),
    lastExecuteTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the last patch job ran successfully.',
        readOnly: true,
      }),
    ),
    monthly: t.Optional(MonthlyScheduleSchema),
    nextExecuteTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the next patch job is scheduled to run.',
        readOnly: true,
      }),
    ),
    startTime: t.Optional(
      t.String({
        description:
          'Optional. The time that the recurring schedule becomes effective. Defaults to `create_time` of the patch deployment.',
      }),
    ),
    timeOfDay: t.Optional(TimeOfDaySchema),
    timeZone: t.Optional(TimeZoneSchema),
    weekly: t.Optional(WeeklyScheduleSchema),
  },
  { description: 'Sets the time for recurring patch deployments.' },
)

export const PatchDeploymentSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Time the patch deployment was created. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Optional. Description of the patch deployment. Length of the description is limited to 1024 characters.',
      }),
    ),
    duration: t.Optional(
      t.String({
        description:
          'Optional. Duration of the patch. After the duration ends, the patch times out.',
      }),
    ),
    instanceFilter: t.Optional(PatchInstanceFilterSchema),
    lastExecuteTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The last time a patch job was started by this deployment. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Unique name for the patch deployment resource in a project. The patch deployment name is in the form: `projects/{project_id}/patchDeployments/{patch_deployment_id}`. This field is ignored when you create a new patch deployment.',
      }),
    ),
    oneTimeSchedule: t.Optional(OneTimeScheduleSchema),
    patchConfig: t.Optional(PatchConfigSchema),
    recurringSchedule: t.Optional(RecurringScheduleSchema),
    rollout: t.Optional(PatchRolloutSchema),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'ACTIVE', 'PAUSED'], {
        description: 'Output only. Current state of the patch deployment.',
        readOnly: true,
        default: undefined,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Time the patch deployment was last updated. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Patch deployments are configurations that individual patch jobs use to complete a patch. These configurations include instance filter, package repository settings, and a schedule. For more information about creating and managing patch deployments, see [Scheduling patch jobs](https://cloud.google.com/compute/docs/os-patch-management/schedule-patch-jobs).',
  },
)

export const ListPatchDeploymentsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A pagination token that can be used to get the next page of patch deployments.',
      }),
    ),
    patchDeployments: t.Optional(
      t.Array(PatchDeploymentSchema, { description: 'The list of patch deployments.' }),
    ),
  },
  { description: 'A response message for listing patch deployments.' },
)

export const PatchJobInstanceDetailsSchema = t.Object(
  {
    attemptCount: t.Optional(
      t.String({
        description: 'The number of times the agent that the agent attempts to apply the patch.',
      }),
    ),
    failureReason: t.Optional(
      t.String({ description: 'If the patch fails, this field provides the reason.' }),
    ),
    instanceSystemId: t.Optional(
      t.String({
        description:
          'The unique identifier for the instance. This identifier is defined by the server.',
      }),
    ),
    name: t.Optional(
      t.String({ description: 'The instance name in the form `projects/*/zones/*/instances/*`' }),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Current state of instance patch.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Patch details for a VM instance. For more information about reviewing VM instance details, see [Listing all VM instance details for a specific patch job](https://cloud.google.com/compute/docs/os-patch-management/manage-patch-jobs#list-instance-details).',
  },
)

export const ListPatchJobInstanceDetailsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description: 'A pagination token that can be used to get the next page of results.',
      }),
    ),
    patchJobInstanceDetails: t.Optional(
      t.Array(PatchJobInstanceDetailsSchema, { description: 'A list of instance status.' }),
    ),
  },
  { description: 'A response message for listing the instances details for a patch job.' },
)

export const PatchJobInstanceDetailsSummarySchema = t.Object(
  {
    ackedInstanceCount: t.Optional(
      t.String({ description: 'Number of instances that have acked and will start shortly.' }),
    ),
    applyingPatchesInstanceCount: t.Optional(
      t.String({ description: 'Number of instances that are applying patches.' }),
    ),
    downloadingPatchesInstanceCount: t.Optional(
      t.String({ description: 'Number of instances that are downloading patches.' }),
    ),
    failedInstanceCount: t.Optional(t.String({ description: 'Number of instances that failed.' })),
    inactiveInstanceCount: t.Optional(
      t.String({ description: 'Number of instances that are inactive.' }),
    ),
    noAgentDetectedInstanceCount: t.Optional(
      t.String({
        description:
          'Number of instances that do not appear to be running the agent. Check to ensure that the agent is installed, running, and able to communicate with the service.',
      }),
    ),
    notifiedInstanceCount: t.Optional(
      t.String({ description: 'Number of instances notified about patch job.' }),
    ),
    pendingInstanceCount: t.Optional(
      t.String({ description: 'Number of instances pending patch job.' }),
    ),
    postPatchStepInstanceCount: t.Optional(
      t.String({ description: 'Number of instances that are running the post-patch step.' }),
    ),
    prePatchStepInstanceCount: t.Optional(
      t.String({ description: 'Number of instances that are running the pre-patch step.' }),
    ),
    rebootingInstanceCount: t.Optional(t.String({ description: 'Number of instances rebooting.' })),
    startedInstanceCount: t.Optional(
      t.String({ description: 'Number of instances that have started.' }),
    ),
    succeededInstanceCount: t.Optional(
      t.String({ description: 'Number of instances that have completed successfully.' }),
    ),
    succeededRebootRequiredInstanceCount: t.Optional(
      t.String({ description: 'Number of instances that require reboot.' }),
    ),
    timedOutInstanceCount: t.Optional(
      t.String({
        description: 'Number of instances that exceeded the time out while applying the patch.',
      }),
    ),
  },
  {
    description:
      'A summary of the current patch state across all instances that this patch job affects. Contains counts of instances in different states. These states map to `InstancePatchState`. List patch job instance details to see the specific states of each instance.',
  },
)

export const PatchJobSchema = t.Object(
  {
    createTime: t.Optional(t.String({ description: 'Time this patch job was created.' })),
    description: t.Optional(
      t.String({
        description:
          'Description of the patch job. Length of the description is limited to 1024 characters.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description: 'Display name for this patch job. This is not a unique identifier.',
      }),
    ),
    dryRun: t.Optional(
      t.Boolean({
        description:
          'If this patch job is a dry run, the agent reports that it has finished without running any updates on the VM instance.',
      }),
    ),
    duration: t.Optional(
      t.String({
        description: 'Duration of the patch job. After the duration ends, the patch job times out.',
      }),
    ),
    errorMessage: t.Optional(
      t.String({
        description:
          'If this patch job failed, this message provides information about the failure.',
      }),
    ),
    instanceDetailsSummary: t.Optional(PatchJobInstanceDetailsSummarySchema),
    instanceFilter: t.Optional(PatchInstanceFilterSchema),
    name: t.Optional(
      t.String({
        description: 'Unique identifier for this patch job in the form `projects/*/patchJobs/*`',
      }),
    ),
    patchConfig: t.Optional(PatchConfigSchema),
    patchDeployment: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Name of the patch deployment that created this patch job.',
        readOnly: true,
      }),
    ),
    percentComplete: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Reflects the overall progress of the patch job in the range of 0.0 being no progress to 100.0 being complete.',
      }),
    ),
    rollout: t.Optional(PatchRolloutSchema),
    state: t.Optional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'STARTED',
          'INSTANCE_LOOKUP',
          'PATCHING',
          'SUCCEEDED',
          'COMPLETED_WITH_ERRORS',
          'CANCELED',
          'TIMED_OUT',
        ],
        { description: 'The current state of the PatchJob.', default: undefined },
      ),
    ),
    updateTime: t.Optional(t.String({ description: 'Last time this patch job was updated.' })),
  },
  {
    description:
      'A high level representation of a patch job that is either in progress or has completed. Instance details are not included in the job. To paginate through instance details, use `ListPatchJobInstanceDetails`. For more information about patch jobs, see [Creating patch jobs](https://cloud.google.com/compute/docs/os-patch-management/create-patch-job).',
  },
)

export const ListPatchJobsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description: 'A pagination token that can be used to get the next page of results.',
      }),
    ),
    patchJobs: t.Optional(t.Array(PatchJobSchema, { description: 'The list of patch jobs.' })),
  },
  { description: 'A response message for listing patch jobs.' },
)

export const LookupEffectiveGuestPolicyRequestSchema = t.Object(
  {
    osArchitecture: t.Optional(
      t.String({
        description:
          'Architecture of OS running on the instance. The OS Config agent only provides this field for targeting if OS Inventory is enabled for that instance.',
      }),
    ),
    osShortName: t.Optional(
      t.String({
        description:
          'Short name of the OS running on the instance. The OS Config agent only provides this field for targeting if OS Inventory is enabled for that instance.',
      }),
    ),
    osVersion: t.Optional(
      t.String({
        description:
          'Version of the OS running on the instance. The OS Config agent only provides this field for targeting if OS Inventory is enabled for that VM instance.',
      }),
    ),
  },
  {
    description:
      'A request message for getting the effective guest policy assigned to the instance.',
  },
)

export const OSPolicyAssignmentOperationMetadataSchema = t.Object(
  {
    apiMethod: t.Optional(
      t.UnionEnum(['API_METHOD_UNSPECIFIED', 'CREATE', 'UPDATE', 'DELETE'], {
        description: 'The OS policy assignment API method.',
        default: undefined,
      }),
    ),
    osPolicyAssignment: t.Optional(
      t.String({
        description:
          'Reference to the `OSPolicyAssignment` API resource. Format: `projects/{project_number}/locations/{location}/osPolicyAssignments/{os_policy_assignment_id@revision_id}`',
      }),
    ),
    rolloutStartTime: t.Optional(t.String({ description: 'Rollout start time' })),
    rolloutState: t.Optional(
      t.UnionEnum(
        ['ROLLOUT_STATE_UNSPECIFIED', 'IN_PROGRESS', 'CANCELLING', 'CANCELLED', 'SUCCEEDED'],
        { description: 'State of the rollout', default: undefined },
      ),
    ),
    rolloutUpdateTime: t.Optional(t.String({ description: 'Rollout update time' })),
  },
  {
    description:
      'OS policy assignment operation metadata provided by OS policy assignment API methods that return long running operations.',
  },
)

export const PausePatchDeploymentRequestSchema = t.Object(
  {},
  { description: 'A request message for pausing a patch deployment.' },
)

export const ResumePatchDeploymentRequestSchema = t.Object(
  {},
  { description: 'A request message for resuming a patch deployment.' },
)
