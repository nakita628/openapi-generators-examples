import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AptRepositorySchema = Type.Object(
  {
    archiveType: Type.Optional(
      Type.Union(
        [Type.Literal('ARCHIVE_TYPE_UNSPECIFIED'), Type.Literal('DEB'), Type.Literal('DEB_SRC')],
        { description: 'Type of archive files in this repository. The default behavior is DEB.' },
      ),
    ),
    components: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. List of components for this repository. Must contain at least one item.',
      }),
    ),
    distribution: Type.Optional(
      Type.String({ description: 'Required. Distribution of this repository.' }),
    ),
    gpgKey: Type.Optional(
      Type.String({
        description:
          'URI of the key file for this repository. The agent maintains a keyring at `/etc/apt/trusted.gpg.d/osconfig_agent_managed.gpg` containing all the keys in any applied guest policy.',
      }),
    ),
    uri: Type.Optional(Type.String({ description: 'Required. URI for this repository.' })),
  },
  {
    ref: 'AptRepository',
    description:
      'Represents a single Apt package repository. This repository is added to a repo file that is stored at `/etc/apt/sources.list.d/google_osconfig.list`.',
  },
)

export type AptRepository = Static<typeof AptRepositorySchema>

export const AptSettingsSchema = Type.Object(
  {
    excludes: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of packages to exclude from update. These packages will be excluded',
      }),
    ),
    exclusivePackages: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'An exclusive list of packages to be updated. These are the only packages that will be updated. If these packages are not installed, they will be ignored. This field cannot be specified with any other patch configuration fields.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('DIST'), Type.Literal('UPGRADE')],
        {
          description:
            'By changing the type to DIST, the patching is performed using `apt-get dist-upgrade` instead.',
        },
      ),
    ),
  },
  {
    ref: 'AptSettings',
    description:
      'Apt patching is completed by executing `apt-get update && apt-get upgrade`. Additional options can be set to control how this is executed.',
  },
)

export type AptSettings = Static<typeof AptSettingsSchema>

export const AssignmentGroupLabelSchema = Type.Object(
  {
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Google Compute Engine instance labels that must be present for an instance to be included in this assignment group.',
      }),
    ),
  },
  {
    ref: 'AssignmentGroupLabel',
    description:
      'Represents a group of VM intances that can be identified as having all these labels, for example "env=prod and app=web".',
  },
)

export type AssignmentGroupLabel = Static<typeof AssignmentGroupLabelSchema>

export const AssignmentOsTypeSchema = Type.Object(
  {
    osArchitecture: Type.Optional(
      Type.String({
        description:
          'Targets VM instances with OS Inventory enabled and having the following OS architecture.',
      }),
    ),
    osShortName: Type.Optional(
      Type.String({
        description:
          'Targets VM instances with OS Inventory enabled and having the following OS short name, for example "debian" or "windows".',
      }),
    ),
    osVersion: Type.Optional(
      Type.String({
        description:
          'Targets VM instances with OS Inventory enabled and having the following following OS version.',
      }),
    ),
  },
  {
    ref: 'AssignmentOsType',
    description: 'Defines the criteria for selecting VM Instances by OS type.',
  },
)

export type AssignmentOsType = Static<typeof AssignmentOsTypeSchema>

export const AssignmentSchema = Type.Object(
  {
    groupLabels: Type.Optional(
      Type.Array(AssignmentGroupLabelSchema, {
        description:
          'Targets instances matching at least one of these label sets. This allows an assignment to target disparate groups, for example "env=prod or env=staging".',
      }),
    ),
    instanceNamePrefixes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Targets VM instances whose name starts with one of these prefixes. Like labels, this is another way to group VM instances when targeting configs, for example prefix="prod-". Only supported for project-level policies.',
      }),
    ),
    instances: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Targets any of the instances specified. Instances are specified by their URI in the form `zones/[ZONE]/instances/[INSTANCE_NAME]`. Instance targeting is uncommon and is supported to facilitate the management of changes by the instance or to target specific VM instances for development and testing. Only supported for project-level policies and must reference instances within this project.',
      }),
    ),
    osTypes: Type.Optional(
      Type.Array(AssignmentOsTypeSchema, {
        description:
          'Targets VM instances matching at least one of the following OS types. VM instances must match all supplied criteria for a given OsType to be included.',
      }),
    ),
    zones: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Targets instances in any of these zones. Leave empty to target instances in any zone. Zonal targeting is uncommon and is supported to facilitate the management of changes by zone.',
      }),
    ),
  },
  {
    ref: 'Assignment',
    description:
      'An assignment represents the group or groups of VM instances that the policy applies to. If an assignment is empty, it applies to all VM instances. Otherwise, the targeted VM instances must meet all the criteria specified. So if both labels and zones are specified, the policy applies to VM instances with those labels and in those zones.',
  },
)

export type Assignment = Static<typeof AssignmentSchema>

export const CancelPatchJobRequestSchema = Type.Object(
  {},
  { ref: 'CancelPatchJobRequest', description: 'Message for canceling a patch job.' },
)

export type CancelPatchJobRequest = Static<typeof CancelPatchJobRequestSchema>

export const GooRepositorySchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Required. The name of the repository.' })),
    url: Type.Optional(Type.String({ description: 'Required. The url of the repository.' })),
  },
  {
    ref: 'GooRepository',
    description:
      'Represents a Goo package repository. These is added to a repo file that is stored at C:/ProgramData/GooGet/repos/google_osconfig.repo.',
  },
)

export type GooRepository = Static<typeof GooRepositorySchema>

export const YumRepositorySchema = Type.Object(
  {
    baseUrl: Type.Optional(
      Type.String({ description: 'Required. The location of the repository directory.' }),
    ),
    displayName: Type.Optional(Type.String({ description: 'The display name of the repository.' })),
    gpgKeys: Type.Optional(Type.Array(Type.String(), { description: 'URIs of GPG keys.' })),
    id: Type.Optional(
      Type.String({
        description:
          'Required. A one word, unique name for this repository. This is the `repo id` in the Yum config file and also the `display_name` if `display_name` is omitted. This id is also used as the unique identifier when checking for guest policy conflicts.',
      }),
    ),
  },
  {
    ref: 'YumRepository',
    description:
      'Represents a single Yum package repository. This repository is added to a repo file that is stored at `/etc/yum.repos.d/google_osconfig.repo`.',
  },
)

export type YumRepository = Static<typeof YumRepositorySchema>

export const ZypperRepositorySchema = Type.Object(
  {
    baseUrl: Type.Optional(
      Type.String({ description: 'Required. The location of the repository directory.' }),
    ),
    displayName: Type.Optional(Type.String({ description: 'The display name of the repository.' })),
    gpgKeys: Type.Optional(Type.Array(Type.String(), { description: 'URIs of GPG keys.' })),
    id: Type.Optional(
      Type.String({
        description:
          'Required. A one word, unique name for this repository. This is the `repo id` in the zypper config file and also the `display_name` if `display_name` is omitted. This id is also used as the unique identifier when checking for guest policy conflicts.',
      }),
    ),
  },
  {
    ref: 'ZypperRepository',
    description:
      'Represents a single Zypper package repository. This repository is added to a repo file that is stored at `/etc/zypp/repos.d/google_osconfig.repo`.',
  },
)

export type ZypperRepository = Static<typeof ZypperRepositorySchema>

export const PackageRepositorySchema = Type.Object(
  {
    apt: Type.Optional(AptRepositorySchema),
    goo: Type.Optional(GooRepositorySchema),
    yum: Type.Optional(YumRepositorySchema),
    zypper: Type.Optional(ZypperRepositorySchema),
  },
  { ref: 'PackageRepository', description: 'A package repository.' },
)

export type PackageRepository = Static<typeof PackageRepositorySchema>

export const EffectiveGuestPolicySourcedPackageRepositorySchema = Type.Object(
  {
    packageRepository: Type.Optional(PackageRepositorySchema),
    source: Type.Optional(
      Type.String({ description: 'Name of the guest policy providing this config.' }),
    ),
  },
  {
    ref: 'EffectiveGuestPolicySourcedPackageRepository',
    description: 'A guest policy package repository including its source.',
  },
)

export type EffectiveGuestPolicySourcedPackageRepository = Static<
  typeof EffectiveGuestPolicySourcedPackageRepositorySchema
>

export const PackageSchema = Type.Object(
  {
    desiredState: Type.Optional(
      Type.Union(
        [
          Type.Literal('DESIRED_STATE_UNSPECIFIED'),
          Type.Literal('INSTALLED'),
          Type.Literal('UPDATED'),
          Type.Literal('REMOVED'),
        ],
        {
          description:
            'The desired_state the agent should maintain for this package. The default is to ensure the package is installed.',
        },
      ),
    ),
    manager: Type.Optional(
      Type.Union(
        [
          Type.Literal('MANAGER_UNSPECIFIED'),
          Type.Literal('ANY'),
          Type.Literal('APT'),
          Type.Literal('YUM'),
          Type.Literal('ZYPPER'),
          Type.Literal('GOO'),
        ],
        {
          description:
            'Type of package manager that can be used to install this package. If a system does not have the package manager, the package is not installed or removed no error message is returned. By default, or if you specify `ANY`, the agent attempts to install and remove this package using the default package manager. This is useful when creating a policy that applies to different types of systems. The default behavior is ANY.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. The name of the package. A package is uniquely identified for conflict validation by checking the package name and the manager(s) that the package targets.',
      }),
    ),
  },
  {
    ref: 'Package',
    description:
      'Package is a reference to the software package to be installed or removed. The agent on the VM instance uses the system package manager to apply the config. These are the commands that the agent uses to install or remove packages. Apt install: `apt-get update && apt-get -y install package1 package2 package3` remove: `apt-get -y remove package1 package2 package3` Yum install: `yum -y install package1 package2 package3` remove: `yum -y remove package1 package2 package3` Zypper install: `zypper install package1 package2 package3` remove: `zypper rm package1 package2` Googet install: `googet -noconfirm install package1 package2 package3` remove: `googet -noconfirm remove package1 package2 package3`',
  },
)

export type Package = Static<typeof PackageSchema>

export const EffectiveGuestPolicySourcedPackageSchema = Type.Object(
  {
    package: Type.Optional(PackageSchema),
    source: Type.Optional(
      Type.String({ description: 'Name of the guest policy providing this config.' }),
    ),
  },
  {
    ref: 'EffectiveGuestPolicySourcedPackage',
    description: 'A guest policy package including its source.',
  },
)

export type EffectiveGuestPolicySourcedPackage = Static<
  typeof EffectiveGuestPolicySourcedPackageSchema
>

export const SoftwareRecipeArtifactGcsSchema = Type.Object(
  {
    bucket: Type.Optional(
      Type.String({
        description:
          'Bucket of the Google Cloud Storage object. Given an example URL: `https://storage.googleapis.com/my-bucket/foo/bar#1234567` this value would be `my-bucket`.',
      }),
    ),
    generation: Type.Optional(
      Type.String({
        description:
          'Must be provided if allow_insecure is false. Generation number of the Google Cloud Storage object. `https://storage.googleapis.com/my-bucket/foo/bar#1234567` this value would be `1234567`.',
      }),
    ),
    object: Type.Optional(
      Type.String({
        description:
          'Name of the Google Cloud Storage object. As specified [here] (https://cloud.google.com/storage/docs/naming#objectnames) Given an example URL: `https://storage.googleapis.com/my-bucket/foo/bar#1234567` this value would be `foo/bar`.',
      }),
    ),
  },
  {
    ref: 'SoftwareRecipeArtifactGcs',
    description: 'Specifies an artifact available as a Google Cloud Storage object.',
  },
)

export type SoftwareRecipeArtifactGcs = Static<typeof SoftwareRecipeArtifactGcsSchema>

export const SoftwareRecipeArtifactRemoteSchema = Type.Object(
  {
    checksum: Type.Optional(
      Type.String({
        description:
          "Must be provided if `allow_insecure` is `false`. SHA256 checksum in hex format, to compare to the checksum of the artifact. If the checksum is not empty and it doesn't match the artifact then the recipe installation fails before running any of the steps.",
      }),
    ),
    uri: Type.Optional(
      Type.String({
        description:
          'URI from which to fetch the object. It should contain both the protocol and path following the format {protocol}://{location}.',
      }),
    ),
  },
  {
    ref: 'SoftwareRecipeArtifactRemote',
    description: 'Specifies an artifact available via some URI.',
  },
)

export type SoftwareRecipeArtifactRemote = Static<typeof SoftwareRecipeArtifactRemoteSchema>

export const SoftwareRecipeArtifactSchema = Type.Object(
  {
    allowInsecure: Type.Optional(
      Type.Boolean({
        description:
          'Defaults to false. When false, recipes are subject to validations based on the artifact type: Remote: A checksum must be specified, and only protocols with transport-layer security are permitted. GCS: An object generation number must be specified.',
      }),
    ),
    gcs: Type.Optional(SoftwareRecipeArtifactGcsSchema),
    id: Type.Optional(
      Type.String({
        description:
          'Required. Id of the artifact, which the installation and update steps of this recipe can reference. Artifacts in a recipe cannot have the same id.',
      }),
    ),
    remote: Type.Optional(SoftwareRecipeArtifactRemoteSchema),
  },
  { ref: 'SoftwareRecipeArtifact', description: 'Specifies a resource to be used in the recipe.' },
)

export type SoftwareRecipeArtifact = Static<typeof SoftwareRecipeArtifactSchema>

export const SoftwareRecipeStepExtractArchiveSchema = Type.Object(
  {
    artifactId: Type.Optional(
      Type.String({ description: 'Required. The id of the relevant artifact in the recipe.' }),
    ),
    destination: Type.Optional(
      Type.String({
        description:
          'Directory to extract archive to. Defaults to `/` on Linux or `C:\\` on Windows.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('ARCHIVE_TYPE_UNSPECIFIED'),
          Type.Literal('TAR'),
          Type.Literal('TAR_GZIP'),
          Type.Literal('TAR_BZIP'),
          Type.Literal('TAR_LZMA'),
          Type.Literal('TAR_XZ'),
          Type.Literal('ZIP'),
        ],
        { description: 'Required. The type of the archive to extract.' },
      ),
    ),
  },
  {
    ref: 'SoftwareRecipeStepExtractArchive',
    description: 'Extracts an archive of the type specified in the specified directory.',
  },
)

export type SoftwareRecipeStepExtractArchive = Static<typeof SoftwareRecipeStepExtractArchiveSchema>

export const SoftwareRecipeStepInstallDpkgSchema = Type.Object(
  {
    artifactId: Type.Optional(
      Type.String({ description: 'Required. The id of the relevant artifact in the recipe.' }),
    ),
  },
  { ref: 'SoftwareRecipeStepInstallDpkg', description: 'Installs a deb via dpkg.' },
)

export type SoftwareRecipeStepInstallDpkg = Static<typeof SoftwareRecipeStepInstallDpkgSchema>

export const SoftwareRecipeStepCopyFileSchema = Type.Object(
  {
    artifactId: Type.Optional(
      Type.String({ description: 'Required. The id of the relevant artifact in the recipe.' }),
    ),
    destination: Type.Optional(
      Type.String({ description: 'Required. The absolute path on the instance to put the file.' }),
    ),
    overwrite: Type.Optional(
      Type.Boolean({
        description:
          'Whether to allow this step to overwrite existing files. If this is false and the file already exists the file is not overwritten and the step is considered a success. Defaults to false.',
      }),
    ),
    permissions: Type.Optional(
      Type.String({
        description:
          'Consists of three octal digits which represent, in order, the permissions of the owner, group, and other users for the file (similarly to the numeric mode used in the linux chmod utility). Each digit represents a three bit number with the 4 bit corresponding to the read permissions, the 2 bit corresponds to the write bit, and the one bit corresponds to the execute permission. Default behavior is 755. Below are some examples of permissions and their associated values: read, write, and execute: 7 read and execute: 5 read and write: 6 read only: 4',
      }),
    ),
  },
  {
    ref: 'SoftwareRecipeStepCopyFile',
    description: 'Copies the artifact to the specified path on the instance.',
  },
)

export type SoftwareRecipeStepCopyFile = Static<typeof SoftwareRecipeStepCopyFileSchema>

export const SoftwareRecipeStepExecFileSchema = Type.Object(
  {
    allowedExitCodes: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Defaults to [0]. A list of possible return values that the program can return to indicate a success.',
      }),
    ),
    args: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Arguments to be passed to the provided executable.',
      }),
    ),
    artifactId: Type.Optional(
      Type.String({ description: 'The id of the relevant artifact in the recipe.' }),
    ),
    localPath: Type.Optional(
      Type.String({ description: 'The absolute path of the file on the local filesystem.' }),
    ),
  },
  { ref: 'SoftwareRecipeStepExecFile', description: 'Executes an artifact or local file.' },
)

export type SoftwareRecipeStepExecFile = Static<typeof SoftwareRecipeStepExecFileSchema>

export const SoftwareRecipeStepInstallMsiSchema = Type.Object(
  {
    allowedExitCodes: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Return codes that indicate that the software installed or updated successfully. Behaviour defaults to [0]',
      }),
    ),
    artifactId: Type.Optional(
      Type.String({ description: 'Required. The id of the relevant artifact in the recipe.' }),
    ),
    flags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The flags to use when installing the MSI defaults to ["/i"] (i.e. the install flag).',
      }),
    ),
  },
  { ref: 'SoftwareRecipeStepInstallMsi', description: 'Installs an MSI file.' },
)

export type SoftwareRecipeStepInstallMsi = Static<typeof SoftwareRecipeStepInstallMsiSchema>

export const SoftwareRecipeStepInstallRpmSchema = Type.Object(
  {
    artifactId: Type.Optional(
      Type.String({ description: 'Required. The id of the relevant artifact in the recipe.' }),
    ),
  },
  { ref: 'SoftwareRecipeStepInstallRpm', description: 'Installs an rpm file via the rpm utility.' },
)

export type SoftwareRecipeStepInstallRpm = Static<typeof SoftwareRecipeStepInstallRpmSchema>

export const SoftwareRecipeStepRunScriptSchema = Type.Object(
  {
    allowedExitCodes: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Return codes that indicate that the software installed or updated successfully. Behaviour defaults to [0]',
      }),
    ),
    interpreter: Type.Optional(
      Type.Union(
        [
          Type.Literal('INTERPRETER_UNSPECIFIED'),
          Type.Literal('SHELL'),
          Type.Literal('POWERSHELL'),
        ],
        {
          description:
            'The script interpreter to use to run the script. If no interpreter is specified the script is executed directly, which likely only succeed for scripts with [shebang lines](https://en.wikipedia.org/wiki/Shebang_\\(Unix\\)).',
        },
      ),
    ),
    script: Type.Optional(
      Type.String({ description: 'Required. The shell script to be executed.' }),
    ),
  },
  { ref: 'SoftwareRecipeStepRunScript', description: 'Runs a script through an interpreter.' },
)

export type SoftwareRecipeStepRunScript = Static<typeof SoftwareRecipeStepRunScriptSchema>

export const SoftwareRecipeStepSchema = Type.Object(
  {
    archiveExtraction: Type.Optional(SoftwareRecipeStepExtractArchiveSchema),
    dpkgInstallation: Type.Optional(SoftwareRecipeStepInstallDpkgSchema),
    fileCopy: Type.Optional(SoftwareRecipeStepCopyFileSchema),
    fileExec: Type.Optional(SoftwareRecipeStepExecFileSchema),
    msiInstallation: Type.Optional(SoftwareRecipeStepInstallMsiSchema),
    rpmInstallation: Type.Optional(SoftwareRecipeStepInstallRpmSchema),
    scriptRun: Type.Optional(SoftwareRecipeStepRunScriptSchema),
  },
  {
    ref: 'SoftwareRecipeStep',
    description: 'An action that can be taken as part of installing or updating a recipe.',
  },
)

export type SoftwareRecipeStep = Static<typeof SoftwareRecipeStepSchema>

export const SoftwareRecipeSchema = Type.Object(
  {
    artifacts: Type.Optional(
      Type.Array(SoftwareRecipeArtifactSchema, {
        description: 'Resources available to be used in the steps in the recipe.',
      }),
    ),
    desiredState: Type.Optional(
      Type.Union(
        [
          Type.Literal('DESIRED_STATE_UNSPECIFIED'),
          Type.Literal('INSTALLED'),
          Type.Literal('UPDATED'),
          Type.Literal('REMOVED'),
        ],
        {
          description:
            "Default is INSTALLED. The desired state the agent should maintain for this recipe. INSTALLED: The software recipe is installed on the instance but won't be updated to new versions. UPDATED: The software recipe is installed on the instance. The recipe is updated to a higher version, if a higher version of the recipe is assigned to this instance. REMOVE: Remove is unsupported for software recipes and attempts to create or update a recipe to the REMOVE state is rejected.",
        },
      ),
    ),
    installSteps: Type.Optional(
      Type.Array(SoftwareRecipeStepSchema, {
        description:
          'Actions to be taken for installing this recipe. On failure it stops executing steps and does not attempt another installation. Any steps taken (including partially completed steps) are not rolled back.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. Unique identifier for the recipe. Only one recipe with a given name is installed on an instance. Names are also used to identify resources which helps to determine whether guest policies have conflicts. This means that requests to create multiple recipes with the same name and version are rejected since they could potentially have conflicting assignments.',
      }),
    ),
    updateSteps: Type.Optional(
      Type.Array(SoftwareRecipeStepSchema, {
        description:
          'Actions to be taken for updating this recipe. On failure it stops executing steps and does not attempt another update for this recipe. Any steps taken (including partially completed steps) are not rolled back.',
      }),
    ),
    version: Type.Optional(
      Type.String({
        description:
          'The version of this software recipe. Version can be up to 4 period separated numbers (e.g. 12.34.56.78).',
      }),
    ),
  },
  {
    ref: 'SoftwareRecipe',
    description:
      'A software recipe is a set of instructions for installing and configuring a piece of software. It consists of a set of artifacts that are downloaded, and a set of steps that install, configure, and/or update the software. Recipes support installing and updating software from artifacts in the following formats: Zip archive, Tar archive, Windows MSI, Debian package, and RPM package. Additionally, recipes support executing a script (either defined in a file or directly in this api) in bash, sh, cmd, and powershell. Updating a software recipe If a recipe is assigned to an instance and there is a recipe with the same name but a lower version already installed and the assigned state of the recipe is `UPDATED`, then the recipe is updated to the new version. Script Working Directories Each script or execution step is run in its own temporary directory which is deleted after completing the step.',
  },
)

export type SoftwareRecipe = Static<typeof SoftwareRecipeSchema>

export const EffectiveGuestPolicySourcedSoftwareRecipeSchema = Type.Object(
  {
    softwareRecipe: Type.Optional(SoftwareRecipeSchema),
    source: Type.Optional(
      Type.String({ description: 'Name of the guest policy providing this config.' }),
    ),
  },
  {
    ref: 'EffectiveGuestPolicySourcedSoftwareRecipe',
    description: 'A guest policy recipe including its source.',
  },
)

export type EffectiveGuestPolicySourcedSoftwareRecipe = Static<
  typeof EffectiveGuestPolicySourcedSoftwareRecipeSchema
>

export const EffectiveGuestPolicySchema = Type.Object(
  {
    packageRepositories: Type.Optional(
      Type.Array(EffectiveGuestPolicySourcedPackageRepositorySchema, {
        description: 'List of package repository configurations assigned to the VM instance.',
      }),
    ),
    packages: Type.Optional(
      Type.Array(EffectiveGuestPolicySourcedPackageSchema, {
        description: 'List of package configurations assigned to the VM instance.',
      }),
    ),
    softwareRecipes: Type.Optional(
      Type.Array(EffectiveGuestPolicySourcedSoftwareRecipeSchema, {
        description: 'List of recipes assigned to the VM instance.',
      }),
    ),
  },
  {
    ref: 'EffectiveGuestPolicy',
    description: 'The effective guest policy that applies to a VM instance.',
  },
)

export type EffectiveGuestPolicy = Static<typeof EffectiveGuestPolicySchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const GcsObjectSchema = Type.Object(
  {
    bucket: Type.Optional(
      Type.String({ description: 'Required. Bucket of the Google Cloud Storage object.' }),
    ),
    generationNumber: Type.Optional(
      Type.String({
        description:
          'Required. Generation number of the Google Cloud Storage object. This is used to ensure that the ExecStep specified by this PatchJob does not change.',
      }),
    ),
    object: Type.Optional(
      Type.String({ description: 'Required. Name of the Google Cloud Storage object.' }),
    ),
  },
  { ref: 'GcsObject', description: 'Google Cloud Storage object representation.' },
)

export type GcsObject = Static<typeof GcsObjectSchema>

export const ExecStepConfigSchema = Type.Object(
  {
    allowedSuccessCodes: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Defaults to [0]. A list of possible return values that the execution can return to indicate a success.',
      }),
    ),
    gcsObject: Type.Optional(GcsObjectSchema),
    interpreter: Type.Optional(
      Type.Union(
        [
          Type.Literal('INTERPRETER_UNSPECIFIED'),
          Type.Literal('NONE'),
          Type.Literal('SHELL'),
          Type.Literal('POWERSHELL'),
        ],
        {
          description:
            'The script interpreter to use to run the script. If no interpreter is specified the script will be executed directly, which will likely only succeed for scripts with [shebang lines] (https://en.wikipedia.org/wiki/Shebang_\\(Unix\\)).',
        },
      ),
    ),
    localPath: Type.Optional(
      Type.String({ description: 'An absolute path to the executable on the VM.' }),
    ),
  },
  { ref: 'ExecStepConfig', description: 'Common configurations for an ExecStep.' },
)

export type ExecStepConfig = Static<typeof ExecStepConfigSchema>

export const ExecStepSchema = Type.Object(
  {
    linuxExecStepConfig: Type.Optional(ExecStepConfigSchema),
    windowsExecStepConfig: Type.Optional(ExecStepConfigSchema),
  },
  { ref: 'ExecStep', description: 'A step that runs an executable for a PatchJob.' },
)

export type ExecStep = Static<typeof ExecStepSchema>

export const PatchInstanceFilterGroupLabelSchema = Type.Object(
  {
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Compute Engine instance labels that must be present for a VM instance to be targeted by this filter.',
      }),
    ),
  },
  {
    ref: 'PatchInstanceFilterGroupLabel',
    description:
      'Represents a group of VMs that can be identified as having all these labels, for example "env=prod and app=web".',
  },
)

export type PatchInstanceFilterGroupLabel = Static<typeof PatchInstanceFilterGroupLabelSchema>

export const PatchInstanceFilterSchema = Type.Object(
  {
    all: Type.Optional(
      Type.Boolean({
        description:
          'Target all VM instances in the project. If true, no other criteria is permitted.',
      }),
    ),
    groupLabels: Type.Optional(
      Type.Array(PatchInstanceFilterGroupLabelSchema, {
        description:
          'Targets VM instances matching at least one of these label sets. This allows targeting of disparate groups, for example "env=prod or env=staging".',
      }),
    ),
    instanceNamePrefixes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Targets VMs whose name starts with one of these prefixes. Similar to labels, this is another way to group VMs when targeting configs, for example prefix="prod-".',
      }),
    ),
    instances: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Targets any of the VM instances specified. Instances are specified by their URI in the form `zones/[ZONE]/instances/[INSTANCE_NAME]`, `projects/[PROJECT_ID]/zones/[ZONE]/instances/[INSTANCE_NAME]`, or `https://www.googleapis.com/compute/v1/projects/[PROJECT_ID]/zones/[ZONE]/instances/[INSTANCE_NAME]`',
      }),
    ),
    zones: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Targets VM instances in ANY of these zones. Leave empty to target VM instances in any zone.',
      }),
    ),
  },
  {
    ref: 'PatchInstanceFilter',
    description:
      'A filter to target VM instances for patching. The targeted VMs must meet all criteria specified. So if both labels and zones are specified, the patch job targets only VMs with those labels and in those zones.',
  },
)

export type PatchInstanceFilter = Static<typeof PatchInstanceFilterSchema>

export const GooSettingsSchema = Type.Object(
  {},
  { ref: 'GooSettings', description: 'Googet patching is performed by running `googet update`.' },
)

export type GooSettings = Static<typeof GooSettingsSchema>

export const WindowsUpdateSettingsSchema = Type.Object(
  {
    classifications: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('CLASSIFICATION_UNSPECIFIED'),
          Type.Literal('CRITICAL'),
          Type.Literal('SECURITY'),
          Type.Literal('DEFINITION'),
          Type.Literal('DRIVER'),
          Type.Literal('FEATURE_PACK'),
          Type.Literal('SERVICE_PACK'),
          Type.Literal('TOOL'),
          Type.Literal('UPDATE_ROLLUP'),
          Type.Literal('UPDATE'),
        ]),
        {
          description:
            'Only apply updates of these windows update classifications. If empty, all updates are applied.',
        },
      ),
    ),
    excludes: Type.Optional(
      Type.Array(Type.String(), { description: 'List of KBs to exclude from update.' }),
    ),
    exclusivePatches: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'An exclusive list of kbs to be updated. These are the only patches that will be updated. This field must not be used with other patch configurations.',
      }),
    ),
  },
  {
    ref: 'WindowsUpdateSettings',
    description: 'Windows patching is performed using the Windows Update Agent.',
  },
)

export type WindowsUpdateSettings = Static<typeof WindowsUpdateSettingsSchema>

export const YumSettingsSchema = Type.Object(
  {
    excludes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of packages to exclude from update. These packages are excluded by using the yum `--exclude` flag.',
      }),
    ),
    exclusivePackages: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'An exclusive list of packages to be updated. These are the only packages that will be updated. If these packages are not installed, they will be ignored. This field must not be specified with any other patch configuration fields.',
      }),
    ),
    minimal: Type.Optional(
      Type.Boolean({ description: 'Will cause patch to run `yum update-minimal` instead.' }),
    ),
    security: Type.Optional(
      Type.Boolean({
        description: 'Adds the `--security` flag to `yum update`. Not supported on all platforms.',
      }),
    ),
  },
  {
    ref: 'YumSettings',
    description:
      'Yum patching is performed by executing `yum update`. Additional options can be set to control how this is executed. Note that not all settings are supported on all platforms.',
  },
)

export type YumSettings = Static<typeof YumSettingsSchema>

export const ZypperSettingsSchema = Type.Object(
  {
    categories: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Install only patches with these categories. Common categories include security, recommended, and feature.',
      }),
    ),
    excludes: Type.Optional(
      Type.Array(Type.String(), { description: 'List of patches to exclude from update.' }),
    ),
    exclusivePatches: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "An exclusive list of patches to be updated. These are the only patches that will be installed using 'zypper patch patch:' command. This field must not be used with any other patch configuration fields.",
      }),
    ),
    severities: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Install only patches with these severities. Common severities include critical, important, moderate, and low.',
      }),
    ),
    withOptional: Type.Optional(
      Type.Boolean({ description: 'Adds the `--with-optional` flag to `zypper patch`.' }),
    ),
    withUpdate: Type.Optional(
      Type.Boolean({ description: 'Adds the `--with-update` flag, to `zypper patch`.' }),
    ),
  },
  {
    ref: 'ZypperSettings',
    description:
      'Zypper patching is performed by running `zypper patch`. See also https://en.opensuse.org/SDB:Zypper_manual.',
  },
)

export type ZypperSettings = Static<typeof ZypperSettingsSchema>

export const PatchConfigSchema = Type.Object(
  {
    apt: Type.Optional(AptSettingsSchema),
    goo: Type.Optional(GooSettingsSchema),
    migInstancesAllowed: Type.Optional(
      Type.Boolean({
        description: 'Allows the patch job to run on Managed instance groups (MIGs).',
      }),
    ),
    postStep: Type.Optional(ExecStepSchema),
    preStep: Type.Optional(ExecStepSchema),
    rebootConfig: Type.Optional(
      Type.Union(
        [
          Type.Literal('REBOOT_CONFIG_UNSPECIFIED'),
          Type.Literal('DEFAULT'),
          Type.Literal('ALWAYS'),
          Type.Literal('NEVER'),
        ],
        { description: 'Post-patch reboot settings.' },
      ),
    ),
    windowsUpdate: Type.Optional(WindowsUpdateSettingsSchema),
    yum: Type.Optional(YumSettingsSchema),
    zypper: Type.Optional(ZypperSettingsSchema),
  },
  {
    ref: 'PatchConfig',
    description:
      'Patch configuration specifications. Contains details on how to apply the patch(es) to a VM instance.',
  },
)

export type PatchConfig = Static<typeof PatchConfigSchema>

export const FixedOrPercentSchema = Type.Object(
  {
    fixed: Type.Optional(Type.Integer({ description: 'Specifies a fixed value.' })),
    percent: Type.Optional(
      Type.Integer({
        description:
          'Specifies the relative value defined as a percentage, which will be multiplied by a reference value.',
      }),
    ),
  },
  {
    ref: 'FixedOrPercent',
    description:
      'Message encapsulating a value that can be either absolute ("fixed") or relative ("percent") to a value.',
  },
)

export type FixedOrPercent = Static<typeof FixedOrPercentSchema>

export const PatchRolloutSchema = Type.Object(
  {
    disruptionBudget: Type.Optional(FixedOrPercentSchema),
    mode: Type.Optional(
      Type.Union(
        [
          Type.Literal('MODE_UNSPECIFIED'),
          Type.Literal('ZONE_BY_ZONE'),
          Type.Literal('CONCURRENT_ZONES'),
        ],
        { description: 'Mode of the patch rollout.' },
      ),
    ),
  },
  {
    ref: 'PatchRollout',
    description:
      'Patch rollout configuration specifications. Contains details on the concurrency control when applying patch(es) to all targeted VMs.',
  },
)

export type PatchRollout = Static<typeof PatchRolloutSchema>

export const ExecutePatchJobRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Description of the patch job. Length of the description is limited to 1024 characters.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description: 'Display name for this patch job. This does not have to be unique.',
      }),
    ),
    dryRun: Type.Optional(
      Type.Boolean({
        description:
          'If this patch is a dry-run only, instances are contacted but will do nothing.',
      }),
    ),
    duration: Type.Optional(
      Type.String({
        description: 'Duration of the patch job. After the duration ends, the patch job times out.',
      }),
    ),
    instanceFilter: Type.Optional(PatchInstanceFilterSchema),
    patchConfig: Type.Optional(PatchConfigSchema),
    rollout: Type.Optional(PatchRolloutSchema),
  },
  {
    ref: 'ExecutePatchJobRequest',
    description: 'A request message to initiate patching across Compute Engine instances.',
  },
)

export type ExecutePatchJobRequest = Static<typeof ExecutePatchJobRequestSchema>

export const GoogleCloudOsconfigV1OSPolicyAssignmentOperationMetadataSchema = Type.Object(
  {
    apiMethod: Type.Optional(
      Type.Union(
        [
          Type.Literal('API_METHOD_UNSPECIFIED'),
          Type.Literal('CREATE'),
          Type.Literal('UPDATE'),
          Type.Literal('DELETE'),
        ],
        { description: 'The OS policy assignment API method.' },
      ),
    ),
    osPolicyAssignment: Type.Optional(
      Type.String({
        description:
          'Reference to the `OSPolicyAssignment` API resource. Format: `projects/{project_number}/locations/{location}/osPolicyAssignments/{os_policy_assignment_id@revision_id}`',
      }),
    ),
    rolloutStartTime: Type.Optional(Type.String({ description: 'Rollout start time' })),
    rolloutState: Type.Optional(
      Type.Union(
        [
          Type.Literal('ROLLOUT_STATE_UNSPECIFIED'),
          Type.Literal('IN_PROGRESS'),
          Type.Literal('CANCELLING'),
          Type.Literal('CANCELLED'),
          Type.Literal('SUCCEEDED'),
        ],
        { description: 'State of the rollout' },
      ),
    ),
    rolloutUpdateTime: Type.Optional(Type.String({ description: 'Rollout update time' })),
  },
  {
    ref: 'GoogleCloudOsconfigV1__OSPolicyAssignmentOperationMetadata',
    description:
      'OS policy assignment operation metadata provided by OS policy assignment API methods that return long running operations.',
  },
)

export type GoogleCloudOsconfigV1OSPolicyAssignmentOperationMetadata = Static<
  typeof GoogleCloudOsconfigV1OSPolicyAssignmentOperationMetadataSchema
>

export const GuestPolicySchema = Type.Object(
  {
    assignment: Type.Optional(AssignmentSchema),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Time this guest policy was created.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Description of the guest policy. Length of the description is limited to 1024 characters.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          "The etag for this guest policy. If this is provided on update, it must match the server's etag.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. Unique name of the resource in this project using one of the following forms: `projects/{project_number}/guestPolicies/{guest_policy_id}`.',
      }),
    ),
    packageRepositories: Type.Optional(
      Type.Array(PackageRepositorySchema, {
        description:
          'A list of package repositories to configure on the VM instance. This is done before any other configs are applied so they can use these repos. Package repositories are only configured if the corresponding package manager(s) are available.',
      }),
    ),
    packages: Type.Optional(
      Type.Array(PackageSchema, {
        description: 'The software packages to be managed by this policy.',
      }),
    ),
    recipes: Type.Optional(
      Type.Array(SoftwareRecipeSchema, {
        description: 'A list of Recipes to install on the VM instance.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. Last time this guest policy was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GuestPolicy',
    description:
      'An OS Config resource representing a guest configuration policy. These policies represent the desired state for VM instance guest environments including packages to install or remove, package repository configurations, and software to install.',
  },
)

export type GuestPolicy = Static<typeof GuestPolicySchema>

export const ListGuestPoliciesResponseSchema = Type.Object(
  {
    guestPolicies: Type.Optional(
      Type.Array(GuestPolicySchema, { description: 'The list of GuestPolicies.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'A pagination token that can be used to get the next page of guest policies.',
      }),
    ),
  },
  {
    ref: 'ListGuestPoliciesResponse',
    description: 'A response message for listing guest policies.',
  },
)

export type ListGuestPoliciesResponse = Static<typeof ListGuestPoliciesResponseSchema>

export const OneTimeScheduleSchema = Type.Object(
  {
    executeTime: Type.Optional(
      Type.String({ description: 'Required. The desired patch job execution time.' }),
    ),
  },
  {
    ref: 'OneTimeSchedule',
    description:
      'Sets the time for a one time patch deployment. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
  },
)

export type OneTimeSchedule = Static<typeof OneTimeScheduleSchema>

export const WeekDayOfMonthSchema = Type.Object(
  {
    dayOfWeek: Type.Optional(
      Type.Union(
        [
          Type.Literal('DAY_OF_WEEK_UNSPECIFIED'),
          Type.Literal('MONDAY'),
          Type.Literal('TUESDAY'),
          Type.Literal('WEDNESDAY'),
          Type.Literal('THURSDAY'),
          Type.Literal('FRIDAY'),
          Type.Literal('SATURDAY'),
          Type.Literal('SUNDAY'),
        ],
        { description: 'Required. A day of the week.' },
      ),
    ),
    dayOffset: Type.Optional(
      Type.Integer({
        description:
          'Optional. Represents the number of days before or after the given week day of month that the patch deployment is scheduled for. For example if `week_ordinal` and `day_of_week` values point to the second day of the month and this `day_offset` value is set to `3`, the patch deployment takes place three days after the second Tuesday of the month. If this value is negative, for example -5, the patches are deployed five days before before the second Tuesday of the month. Allowed values are in range [-30, 30].',
      }),
    ),
    weekOrdinal: Type.Optional(
      Type.Integer({
        description:
          'Required. Week number in a month. 1-4 indicates the 1st to 4th week of the month. -1 indicates the last week of the month.',
      }),
    ),
  },
  {
    ref: 'WeekDayOfMonth',
    description: 'Represents one week day in a month. An example is "the 4th Sunday".',
  },
)

export type WeekDayOfMonth = Static<typeof WeekDayOfMonthSchema>

export const MonthlyScheduleSchema = Type.Object(
  {
    monthDay: Type.Optional(
      Type.Integer({
        description:
          'Required. One day of the month. 1-31 indicates the 1st to the 31st day. -1 indicates the last day of the month. Months without the target day will be skipped. For example, a schedule to run "every month on the 31st" will not run in February, April, June, etc.',
      }),
    ),
    weekDayOfMonth: Type.Optional(WeekDayOfMonthSchema),
  },
  {
    ref: 'MonthlySchedule',
    description:
      'Represents a monthly schedule. An example of a valid monthly schedule is "on the third Tuesday of the month" or "on the 15th of the month".',
  },
)

export type MonthlySchedule = Static<typeof MonthlyScheduleSchema>

export const TimeOfDaySchema = Type.Object(
  {
    hours: Type.Optional(
      Type.Integer({
        description:
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      }),
    ),
    minutes: Type.Optional(
      Type.Integer({ description: 'Minutes of hour of day. Must be from 0 to 59.' }),
    ),
    nanos: Type.Optional(
      Type.Integer({
        description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
      }),
    ),
    seconds: Type.Optional(
      Type.Integer({
        description:
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
      }),
    ),
  },
  {
    ref: 'TimeOfDay',
    description:
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  },
)

export type TimeOfDay = Static<typeof TimeOfDaySchema>

export const TimeZoneSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'IANA Time Zone Database time zone, e.g. "America/New_York".' }),
    ),
    version: Type.Optional(
      Type.String({
        description: 'Optional. IANA Time Zone Database version number, e.g. "2019a".',
      }),
    ),
  },
  {
    ref: 'TimeZone',
    description:
      'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
  },
)

export type TimeZone = Static<typeof TimeZoneSchema>

export const WeeklyScheduleSchema = Type.Object(
  {
    dayOfWeek: Type.Optional(
      Type.Union(
        [
          Type.Literal('DAY_OF_WEEK_UNSPECIFIED'),
          Type.Literal('MONDAY'),
          Type.Literal('TUESDAY'),
          Type.Literal('WEDNESDAY'),
          Type.Literal('THURSDAY'),
          Type.Literal('FRIDAY'),
          Type.Literal('SATURDAY'),
          Type.Literal('SUNDAY'),
        ],
        { description: 'Required. Day of the week.' },
      ),
    ),
  },
  { ref: 'WeeklySchedule', description: 'Represents a weekly schedule.' },
)

export type WeeklySchedule = Static<typeof WeeklyScheduleSchema>

export const RecurringScheduleSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description:
          'Optional. The end time at which a recurring patch deployment schedule is no longer active.',
      }),
    ),
    frequency: Type.Optional(
      Type.Union(
        [
          Type.Literal('FREQUENCY_UNSPECIFIED'),
          Type.Literal('WEEKLY'),
          Type.Literal('MONTHLY'),
          Type.Literal('DAILY'),
        ],
        { description: 'Required. The frequency unit of this recurring schedule.' },
      ),
    ),
    lastExecuteTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the last patch job ran successfully.',
        readOnly: true,
      }),
    ),
    monthly: Type.Optional(MonthlyScheduleSchema),
    nextExecuteTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the next patch job is scheduled to run.',
        readOnly: true,
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'Optional. The time that the recurring schedule becomes effective. Defaults to `create_time` of the patch deployment.',
      }),
    ),
    timeOfDay: Type.Optional(TimeOfDaySchema),
    timeZone: Type.Optional(TimeZoneSchema),
    weekly: Type.Optional(WeeklyScheduleSchema),
  },
  { ref: 'RecurringSchedule', description: 'Sets the time for recurring patch deployments.' },
)

export type RecurringSchedule = Static<typeof RecurringScheduleSchema>

export const PatchDeploymentSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. Time the patch deployment was created. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Optional. Description of the patch deployment. Length of the description is limited to 1024 characters.',
      }),
    ),
    duration: Type.Optional(
      Type.String({
        description:
          'Optional. Duration of the patch. After the duration ends, the patch times out.',
      }),
    ),
    instanceFilter: Type.Optional(PatchInstanceFilterSchema),
    lastExecuteTime: Type.Optional(
      Type.String({
        description:
          'Output only. The last time a patch job was started by this deployment. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Unique name for the patch deployment resource in a project. The patch deployment name is in the form: `projects/{project_id}/patchDeployments/{patch_deployment_id}`. This field is ignored when you create a new patch deployment.',
      }),
    ),
    oneTimeSchedule: Type.Optional(OneTimeScheduleSchema),
    patchConfig: Type.Optional(PatchConfigSchema),
    recurringSchedule: Type.Optional(RecurringScheduleSchema),
    rollout: Type.Optional(PatchRolloutSchema),
    state: Type.Optional(
      Type.Union(
        [Type.Literal('STATE_UNSPECIFIED'), Type.Literal('ACTIVE'), Type.Literal('PAUSED')],
        { description: 'Output only. Current state of the patch deployment.', readOnly: true },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Output only. Time the patch deployment was last updated. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PatchDeployment',
    description:
      'Patch deployments are configurations that individual patch jobs use to complete a patch. These configurations include instance filter, package repository settings, and a schedule. For more information about creating and managing patch deployments, see [Scheduling patch jobs](https://cloud.google.com/compute/docs/os-patch-management/schedule-patch-jobs).',
  },
)

export type PatchDeployment = Static<typeof PatchDeploymentSchema>

export const ListPatchDeploymentsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A pagination token that can be used to get the next page of patch deployments.',
      }),
    ),
    patchDeployments: Type.Optional(
      Type.Array(PatchDeploymentSchema, { description: 'The list of patch deployments.' }),
    ),
  },
  {
    ref: 'ListPatchDeploymentsResponse',
    description: 'A response message for listing patch deployments.',
  },
)

export type ListPatchDeploymentsResponse = Static<typeof ListPatchDeploymentsResponseSchema>

export const PatchJobInstanceDetailsSchema = Type.Object(
  {
    attemptCount: Type.Optional(
      Type.String({
        description: 'The number of times the agent that the agent attempts to apply the patch.',
      }),
    ),
    failureReason: Type.Optional(
      Type.String({ description: 'If the patch fails, this field provides the reason.' }),
    ),
    instanceSystemId: Type.Optional(
      Type.String({
        description:
          'The unique identifier for the instance. This identifier is defined by the server.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The instance name in the form `projects/*/zones/*/instances/*`',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('PATCH_STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('INACTIVE'),
          Type.Literal('NOTIFIED'),
          Type.Literal('STARTED'),
          Type.Literal('DOWNLOADING_PATCHES'),
          Type.Literal('APPLYING_PATCHES'),
          Type.Literal('REBOOTING'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('SUCCEEDED_REBOOT_REQUIRED'),
          Type.Literal('FAILED'),
          Type.Literal('ACKED'),
          Type.Literal('TIMED_OUT'),
          Type.Literal('RUNNING_PRE_PATCH_STEP'),
          Type.Literal('RUNNING_POST_PATCH_STEP'),
          Type.Literal('NO_AGENT_DETECTED'),
        ],
        { description: 'Current state of instance patch.' },
      ),
    ),
  },
  {
    ref: 'PatchJobInstanceDetails',
    description:
      'Patch details for a VM instance. For more information about reviewing VM instance details, see [Listing all VM instance details for a specific patch job](https://cloud.google.com/compute/docs/os-patch-management/manage-patch-jobs#list-instance-details).',
  },
)

export type PatchJobInstanceDetails = Static<typeof PatchJobInstanceDetailsSchema>

export const ListPatchJobInstanceDetailsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description: 'A pagination token that can be used to get the next page of results.',
      }),
    ),
    patchJobInstanceDetails: Type.Optional(
      Type.Array(PatchJobInstanceDetailsSchema, { description: 'A list of instance status.' }),
    ),
  },
  {
    ref: 'ListPatchJobInstanceDetailsResponse',
    description: 'A response message for listing the instances details for a patch job.',
  },
)

export type ListPatchJobInstanceDetailsResponse = Static<
  typeof ListPatchJobInstanceDetailsResponseSchema
>

export const PatchJobInstanceDetailsSummarySchema = Type.Object(
  {
    ackedInstanceCount: Type.Optional(
      Type.String({ description: 'Number of instances that have acked and will start shortly.' }),
    ),
    applyingPatchesInstanceCount: Type.Optional(
      Type.String({ description: 'Number of instances that are applying patches.' }),
    ),
    downloadingPatchesInstanceCount: Type.Optional(
      Type.String({ description: 'Number of instances that are downloading patches.' }),
    ),
    failedInstanceCount: Type.Optional(
      Type.String({ description: 'Number of instances that failed.' }),
    ),
    inactiveInstanceCount: Type.Optional(
      Type.String({ description: 'Number of instances that are inactive.' }),
    ),
    noAgentDetectedInstanceCount: Type.Optional(
      Type.String({
        description:
          'Number of instances that do not appear to be running the agent. Check to ensure that the agent is installed, running, and able to communicate with the service.',
      }),
    ),
    notifiedInstanceCount: Type.Optional(
      Type.String({ description: 'Number of instances notified about patch job.' }),
    ),
    pendingInstanceCount: Type.Optional(
      Type.String({ description: 'Number of instances pending patch job.' }),
    ),
    postPatchStepInstanceCount: Type.Optional(
      Type.String({ description: 'Number of instances that are running the post-patch step.' }),
    ),
    prePatchStepInstanceCount: Type.Optional(
      Type.String({ description: 'Number of instances that are running the pre-patch step.' }),
    ),
    rebootingInstanceCount: Type.Optional(
      Type.String({ description: 'Number of instances rebooting.' }),
    ),
    startedInstanceCount: Type.Optional(
      Type.String({ description: 'Number of instances that have started.' }),
    ),
    succeededInstanceCount: Type.Optional(
      Type.String({ description: 'Number of instances that have completed successfully.' }),
    ),
    succeededRebootRequiredInstanceCount: Type.Optional(
      Type.String({ description: 'Number of instances that require reboot.' }),
    ),
    timedOutInstanceCount: Type.Optional(
      Type.String({
        description: 'Number of instances that exceeded the time out while applying the patch.',
      }),
    ),
  },
  {
    ref: 'PatchJobInstanceDetailsSummary',
    description:
      'A summary of the current patch state across all instances that this patch job affects. Contains counts of instances in different states. These states map to `InstancePatchState`. List patch job instance details to see the specific states of each instance.',
  },
)

export type PatchJobInstanceDetailsSummary = Static<typeof PatchJobInstanceDetailsSummarySchema>

export const PatchJobSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'Time this patch job was created.' })),
    description: Type.Optional(
      Type.String({
        description:
          'Description of the patch job. Length of the description is limited to 1024 characters.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description: 'Display name for this patch job. This is not a unique identifier.',
      }),
    ),
    dryRun: Type.Optional(
      Type.Boolean({
        description:
          'If this patch job is a dry run, the agent reports that it has finished without running any updates on the VM instance.',
      }),
    ),
    duration: Type.Optional(
      Type.String({
        description: 'Duration of the patch job. After the duration ends, the patch job times out.',
      }),
    ),
    errorMessage: Type.Optional(
      Type.String({
        description:
          'If this patch job failed, this message provides information about the failure.',
      }),
    ),
    instanceDetailsSummary: Type.Optional(PatchJobInstanceDetailsSummarySchema),
    instanceFilter: Type.Optional(PatchInstanceFilterSchema),
    name: Type.Optional(
      Type.String({
        description: 'Unique identifier for this patch job in the form `projects/*/patchJobs/*`',
      }),
    ),
    patchConfig: Type.Optional(PatchConfigSchema),
    patchDeployment: Type.Optional(
      Type.String({
        description: 'Output only. Name of the patch deployment that created this patch job.',
        readOnly: true,
      }),
    ),
    percentComplete: Type.Optional(
      Type.Number({
        description:
          'Reflects the overall progress of the patch job in the range of 0.0 being no progress to 100.0 being complete.',
      }),
    ),
    rollout: Type.Optional(PatchRolloutSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('STARTED'),
          Type.Literal('INSTANCE_LOOKUP'),
          Type.Literal('PATCHING'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('COMPLETED_WITH_ERRORS'),
          Type.Literal('CANCELED'),
          Type.Literal('TIMED_OUT'),
        ],
        { description: 'The current state of the PatchJob.' },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Last time this patch job was updated.' }),
    ),
  },
  {
    ref: 'PatchJob',
    description:
      'A high level representation of a patch job that is either in progress or has completed. Instance details are not included in the job. To paginate through instance details, use `ListPatchJobInstanceDetails`. For more information about patch jobs, see [Creating patch jobs](https://cloud.google.com/compute/docs/os-patch-management/create-patch-job).',
  },
)

export type PatchJob = Static<typeof PatchJobSchema>

export const ListPatchJobsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description: 'A pagination token that can be used to get the next page of results.',
      }),
    ),
    patchJobs: Type.Optional(
      Type.Array(PatchJobSchema, { description: 'The list of patch jobs.' }),
    ),
  },
  { ref: 'ListPatchJobsResponse', description: 'A response message for listing patch jobs.' },
)

export type ListPatchJobsResponse = Static<typeof ListPatchJobsResponseSchema>

export const LookupEffectiveGuestPolicyRequestSchema = Type.Object(
  {
    osArchitecture: Type.Optional(
      Type.String({
        description:
          'Architecture of OS running on the instance. The OS Config agent only provides this field for targeting if OS Inventory is enabled for that instance.',
      }),
    ),
    osShortName: Type.Optional(
      Type.String({
        description:
          'Short name of the OS running on the instance. The OS Config agent only provides this field for targeting if OS Inventory is enabled for that instance.',
      }),
    ),
    osVersion: Type.Optional(
      Type.String({
        description:
          'Version of the OS running on the instance. The OS Config agent only provides this field for targeting if OS Inventory is enabled for that VM instance.',
      }),
    ),
  },
  {
    ref: 'LookupEffectiveGuestPolicyRequest',
    description:
      'A request message for getting the effective guest policy assigned to the instance.',
  },
)

export type LookupEffectiveGuestPolicyRequest = Static<
  typeof LookupEffectiveGuestPolicyRequestSchema
>

export const OSPolicyAssignmentOperationMetadataSchema = Type.Object(
  {
    apiMethod: Type.Optional(
      Type.Union(
        [
          Type.Literal('API_METHOD_UNSPECIFIED'),
          Type.Literal('CREATE'),
          Type.Literal('UPDATE'),
          Type.Literal('DELETE'),
        ],
        { description: 'The OS policy assignment API method.' },
      ),
    ),
    osPolicyAssignment: Type.Optional(
      Type.String({
        description:
          'Reference to the `OSPolicyAssignment` API resource. Format: `projects/{project_number}/locations/{location}/osPolicyAssignments/{os_policy_assignment_id@revision_id}`',
      }),
    ),
    rolloutStartTime: Type.Optional(Type.String({ description: 'Rollout start time' })),
    rolloutState: Type.Optional(
      Type.Union(
        [
          Type.Literal('ROLLOUT_STATE_UNSPECIFIED'),
          Type.Literal('IN_PROGRESS'),
          Type.Literal('CANCELLING'),
          Type.Literal('CANCELLED'),
          Type.Literal('SUCCEEDED'),
        ],
        { description: 'State of the rollout' },
      ),
    ),
    rolloutUpdateTime: Type.Optional(Type.String({ description: 'Rollout update time' })),
  },
  {
    ref: 'OSPolicyAssignmentOperationMetadata',
    description:
      'OS policy assignment operation metadata provided by OS policy assignment API methods that return long running operations.',
  },
)

export type OSPolicyAssignmentOperationMetadata = Static<
  typeof OSPolicyAssignmentOperationMetadataSchema
>

export const PausePatchDeploymentRequestSchema = Type.Object(
  {},
  {
    ref: 'PausePatchDeploymentRequest',
    description: 'A request message for pausing a patch deployment.',
  },
)

export type PausePatchDeploymentRequest = Static<typeof PausePatchDeploymentRequestSchema>

export const ResumePatchDeploymentRequestSchema = Type.Object(
  {},
  {
    ref: 'ResumePatchDeploymentRequest',
    description: 'A request message for resuming a patch deployment.',
  },
)

export type ResumePatchDeploymentRequest = Static<typeof ResumePatchDeploymentRequestSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
