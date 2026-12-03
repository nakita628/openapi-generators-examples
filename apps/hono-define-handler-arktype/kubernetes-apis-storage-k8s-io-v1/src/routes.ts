import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const IoK8sApiCoreV1AWSElasticBlockStoreVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType is the filesystem type of the volume that you want to mount. Tip: Ensure that the filesystem type is supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore',
  ),
  'partition?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'partition is the partition in the volume that you want to mount. If omitted, the default is to mount by volume name. Examples: For volume /dev/sda1, you specify the partition as "1". Similarly, the volume partition for /dev/sda is "0" (or you can leave the property empty).',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly value true will force the readOnly setting in VolumeMounts. More info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore',
  ),
  volumeID: type('string').describe(
    'volumeID is unique ID of the persistent disk resource in AWS (Amazon EBS volume). More info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore',
  ),
}).describe(
  'Represents a Persistent Disk resource in AWS.\n\nAn AWS EBS disk must exist before mounting to a container. The disk must also be in the same AWS zone as the kubelet. An AWS EBS disk can only be mounted as read/write once. AWS EBS volumes support ownership management and SELinux relabeling.',
)

export type IoK8sApiCoreV1AWSElasticBlockStoreVolumeSource =
  typeof IoK8sApiCoreV1AWSElasticBlockStoreVolumeSourceSchema.infer

export const IoK8sApiCoreV1AzureDiskVolumeSourceSchema = type({
  'cachingMode?': type('string').describe(
    'cachingMode is the Host Caching mode: None, Read Only, Read Write.',
  ),
  diskName: type('string').describe('diskName is the Name of the data disk in the blob storage'),
  diskURI: type('string').describe('diskURI is the URI of data disk in the blob storage'),
  'fsType?': type('string').describe(
    'fsType is Filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
  ),
  'kind?': type('string').describe(
    'kind expected values are Shared: multiple blob disks per storage account  Dedicated: single blob disk per storage account  Managed: azure managed data disk (only in managed availability set). defaults to shared',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly Defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
  ),
}).describe('AzureDisk represents an Azure Data Disk mount on the host and bind mount to the pod.')

export type IoK8sApiCoreV1AzureDiskVolumeSource =
  typeof IoK8sApiCoreV1AzureDiskVolumeSourceSchema.infer

export const IoK8sApiCoreV1AzureFilePersistentVolumeSourceSchema = type({
  'readOnly?': type('boolean').describe(
    'readOnly defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
  ),
  secretName: type('string').describe(
    'secretName is the name of secret that contains Azure Storage Account Name and Key',
  ),
  'secretNamespace?': type('string').describe(
    'secretNamespace is the namespace of the secret that contains Azure Storage Account Name and Key default is the same as the Pod',
  ),
  shareName: type('string').describe('shareName is the azure Share Name'),
}).describe(
  'AzureFile represents an Azure File Service mount on the host and bind mount to the pod.',
)

export type IoK8sApiCoreV1AzureFilePersistentVolumeSource =
  typeof IoK8sApiCoreV1AzureFilePersistentVolumeSourceSchema.infer

export const IoK8sApiCoreV1SecretReferenceSchema = type({
  'name?': type('string').describe(
    'name is unique within a namespace to reference a secret resource.',
  ),
  'namespace?': type('string').describe(
    'namespace defines the space within which the secret name must be unique.',
  ),
}).describe(
  'SecretReference represents a Secret Reference. It has enough information to retrieve secret in any namespace',
)

export type IoK8sApiCoreV1SecretReference = typeof IoK8sApiCoreV1SecretReferenceSchema.infer

export const IoK8sApiCoreV1CSIPersistentVolumeSourceSchema = type({
  'controllerExpandSecretRef?': IoK8sApiCoreV1SecretReferenceSchema.describe(
    'controllerExpandSecretRef is a reference to the secret object containing sensitive information to pass to the CSI driver to complete the CSI ControllerExpandVolume call. This field is optional, and may be empty if no secret is required. If the secret object contains more than one secret, all secrets are passed.',
  ),
  'controllerPublishSecretRef?': IoK8sApiCoreV1SecretReferenceSchema.describe(
    'controllerPublishSecretRef is a reference to the secret object containing sensitive information to pass to the CSI driver to complete the CSI ControllerPublishVolume and ControllerUnpublishVolume calls. This field is optional, and may be empty if no secret is required. If the secret object contains more than one secret, all secrets are passed.',
  ),
  driver: type('string').describe(
    'driver is the name of the driver to use for this volume. Required.',
  ),
  'fsType?': type('string').describe(
    'fsType to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs".',
  ),
  'nodeExpandSecretRef?': IoK8sApiCoreV1SecretReferenceSchema.describe(
    'nodeExpandSecretRef is a reference to the secret object containing sensitive information to pass to the CSI driver to complete the CSI NodeExpandVolume call. This field is optional, may be omitted if no secret is required. If the secret object contains more than one secret, all secrets are passed.',
  ),
  'nodePublishSecretRef?': IoK8sApiCoreV1SecretReferenceSchema.describe(
    'nodePublishSecretRef is a reference to the secret object containing sensitive information to pass to the CSI driver to complete the CSI NodePublishVolume and NodeUnpublishVolume calls. This field is optional, and may be empty if no secret is required. If the secret object contains more than one secret, all secrets are passed.',
  ),
  'nodeStageSecretRef?': IoK8sApiCoreV1SecretReferenceSchema.describe(
    'nodeStageSecretRef is a reference to the secret object containing sensitive information to pass to the CSI driver to complete the CSI NodeStageVolume and NodeStageVolume and NodeUnstageVolume calls. This field is optional, and may be empty if no secret is required. If the secret object contains more than one secret, all secrets are passed.',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly value to pass to ControllerPublishVolumeRequest. Defaults to false (read/write).',
  ),
  'volumeAttributes?': type({ '[string]': 'string' }).describe(
    'volumeAttributes of the volume to publish.',
  ),
  volumeHandle: type('string').describe(
    'volumeHandle is the unique volume name returned by the CSI volume plugin’s CreateVolume to refer to the volume on all subsequent calls. Required.',
  ),
}).describe('Represents storage that is managed by an external CSI volume driver')

export type IoK8sApiCoreV1CSIPersistentVolumeSource =
  typeof IoK8sApiCoreV1CSIPersistentVolumeSourceSchema.infer

export const IoK8sApiCoreV1CephFSPersistentVolumeSourceSchema = type({
  monitors: type('string[]').describe(
    'monitors is Required: Monitors is a collection of Ceph monitors More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
  ),
  'path?': type('string').describe(
    'path is Optional: Used as the mounted root, rather than the full Ceph tree, default is /',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly is Optional: Defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts. More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
  ),
  'secretFile?': type('string').describe(
    'secretFile is Optional: SecretFile is the path to key ring for User, default is /etc/ceph/user.secret More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
  ),
  'secretRef?': IoK8sApiCoreV1SecretReferenceSchema.describe(
    'secretRef is Optional: SecretRef is reference to the authentication secret for User, default is empty. More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
  ),
  'user?': type('string').describe(
    'user is Optional: User is the rados user name, default is admin More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
  ),
}).describe(
  'Represents a Ceph Filesystem mount that lasts the lifetime of a pod Cephfs volumes do not support ownership management or SELinux relabeling.',
)

export type IoK8sApiCoreV1CephFSPersistentVolumeSource =
  typeof IoK8sApiCoreV1CephFSPersistentVolumeSourceSchema.infer

export const IoK8sApiCoreV1CinderPersistentVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType Filesystem type to mount. Must be a filesystem type supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://examples.k8s.io/mysql-cinder-pd/README.md',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly is Optional: Defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts. More info: https://examples.k8s.io/mysql-cinder-pd/README.md',
  ),
  'secretRef?': IoK8sApiCoreV1SecretReferenceSchema.describe(
    'secretRef is Optional: points to a secret object containing parameters used to connect to OpenStack.',
  ),
  volumeID: type('string').describe(
    'volumeID used to identify the volume in cinder. More info: https://examples.k8s.io/mysql-cinder-pd/README.md',
  ),
}).describe(
  'Represents a cinder volume resource in Openstack. A Cinder volume must exist before mounting to a container. The volume must also be in the same region as the kubelet. Cinder volumes support ownership management and SELinux relabeling.',
)

export type IoK8sApiCoreV1CinderPersistentVolumeSource =
  typeof IoK8sApiCoreV1CinderPersistentVolumeSourceSchema.infer

export const IoK8sApiCoreV1FCVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
  ),
  'lun?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'lun is Optional: FC target lun number',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly is Optional: Defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
  ),
  'targetWWNs?': type('string[]').describe(
    'targetWWNs is Optional: FC target worldwide names (WWNs)',
  ),
  'wwids?': type('string[]').describe(
    'wwids Optional: FC volume world wide identifiers (wwids) Either wwids or combination of targetWWNs and lun must be set, but not both simultaneously.',
  ),
}).describe(
  'Represents a Fibre Channel volume. Fibre Channel volumes can only be mounted as read/write once. Fibre Channel volumes support ownership management and SELinux relabeling.',
)

export type IoK8sApiCoreV1FCVolumeSource = typeof IoK8sApiCoreV1FCVolumeSourceSchema.infer

export const IoK8sApiCoreV1FlexPersistentVolumeSourceSchema = type({
  driver: type('string').describe('driver is the name of the driver to use for this volume.'),
  'fsType?': type('string').describe(
    'fsType is the Filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". The default filesystem depends on FlexVolume script.',
  ),
  'options?': type({ '[string]': 'string' }).describe(
    'options is Optional: this field holds extra command options if any.',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly is Optional: defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
  ),
  'secretRef?': IoK8sApiCoreV1SecretReferenceSchema.describe(
    'secretRef is Optional: SecretRef is reference to the secret object containing sensitive information to pass to the plugin scripts. This may be empty if no secret object is specified. If the secret object contains more than one secret, all secrets are passed to the plugin scripts.',
  ),
}).describe(
  'FlexPersistentVolumeSource represents a generic persistent volume resource that is provisioned/attached using an exec based plugin.',
)

export type IoK8sApiCoreV1FlexPersistentVolumeSource =
  typeof IoK8sApiCoreV1FlexPersistentVolumeSourceSchema.infer

export const IoK8sApiCoreV1FlockerVolumeSourceSchema = type({
  'datasetName?': type('string').describe(
    'datasetName is Name of the dataset stored as metadata -> name on the dataset for Flocker should be considered as deprecated',
  ),
  'datasetUUID?': type('string').describe(
    'datasetUUID is the UUID of the dataset. This is unique identifier of a Flocker dataset',
  ),
}).describe(
  'Represents a Flocker volume mounted by the Flocker agent. One and only one of datasetName and datasetUUID should be set. Flocker volumes do not support ownership management or SELinux relabeling.',
)

export type IoK8sApiCoreV1FlockerVolumeSource = typeof IoK8sApiCoreV1FlockerVolumeSourceSchema.infer

export const IoK8sApiCoreV1GCEPersistentDiskVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType is filesystem type of the volume that you want to mount. Tip: Ensure that the filesystem type is supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk',
  ),
  'partition?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'partition is the partition in the volume that you want to mount. If omitted, the default is to mount by volume name. Examples: For volume /dev/sda1, you specify the partition as "1". Similarly, the volume partition for /dev/sda is "0" (or you can leave the property empty). More info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk',
  ),
  pdName: type('string').describe(
    'pdName is unique name of the PD resource in GCE. Used to identify the disk in GCE. More info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly here will force the ReadOnly setting in VolumeMounts. Defaults to false. More info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk',
  ),
}).describe(
  'Represents a Persistent Disk resource in Google Compute Engine.\n\nA GCE PD must exist before mounting to a container. The disk must also be in the same GCE project and zone as the kubelet. A GCE PD can only be mounted as read/write once or read-only many times. GCE PDs support ownership management and SELinux relabeling.',
)

export type IoK8sApiCoreV1GCEPersistentDiskVolumeSource =
  typeof IoK8sApiCoreV1GCEPersistentDiskVolumeSourceSchema.infer

export const IoK8sApiCoreV1GlusterfsPersistentVolumeSourceSchema = type({
  endpoints: type('string').describe(
    'endpoints is the endpoint name that details Glusterfs topology. More info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod',
  ),
  'endpointsNamespace?': type('string').describe(
    'endpointsNamespace is the namespace that contains Glusterfs endpoint. If this field is empty, the EndpointNamespace defaults to the same namespace as the bound PVC. More info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod',
  ),
  path: type('string').describe(
    'path is the Glusterfs volume path. More info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly here will force the Glusterfs volume to be mounted with read-only permissions. Defaults to false. More info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod',
  ),
}).describe(
  'Represents a Glusterfs mount that lasts the lifetime of a pod. Glusterfs volumes do not support ownership management or SELinux relabeling.',
)

export type IoK8sApiCoreV1GlusterfsPersistentVolumeSource =
  typeof IoK8sApiCoreV1GlusterfsPersistentVolumeSourceSchema.infer

export const IoK8sApiCoreV1HostPathVolumeSourceSchema = type({
  path: type('string').describe(
    'path of the directory on the host. If the path is a symlink, it will follow the link to the real path. More info: https://kubernetes.io/docs/concepts/storage/volumes#hostpath',
  ),
  'type?': type('string').describe(
    'type for HostPath Volume Defaults to "" More info: https://kubernetes.io/docs/concepts/storage/volumes#hostpath',
  ),
}).describe(
  'Represents a host path mapped into a pod. Host path volumes do not support ownership management or SELinux relabeling.',
)

export type IoK8sApiCoreV1HostPathVolumeSource =
  typeof IoK8sApiCoreV1HostPathVolumeSourceSchema.infer

export const IoK8sApiCoreV1ISCSIPersistentVolumeSourceSchema = type({
  'chapAuthDiscovery?': type('boolean').describe(
    'chapAuthDiscovery defines whether support iSCSI Discovery CHAP authentication',
  ),
  'chapAuthSession?': type('boolean').describe(
    'chapAuthSession defines whether support iSCSI Session CHAP authentication',
  ),
  'fsType?': type('string').describe(
    'fsType is the filesystem type of the volume that you want to mount. Tip: Ensure that the filesystem type is supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://kubernetes.io/docs/concepts/storage/volumes#iscsi',
  ),
  'initiatorName?': type('string').describe(
    'initiatorName is the custom iSCSI Initiator Name. If initiatorName is specified with iscsiInterface simultaneously, new iSCSI interface <target portal>:<volume name> will be created for the connection.',
  ),
  iqn: type('string').describe('iqn is Target iSCSI Qualified Name.'),
  'iscsiInterface?': type('string').describe(
    "iscsiInterface is the interface Name that uses an iSCSI transport. Defaults to 'default' (tcp).",
  ),
  'lun?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'lun is iSCSI Target Lun number.',
  ),
  'portals?': type('string[]').describe(
    'portals is the iSCSI Target Portal List. The Portal is either an IP or ip_addr:port if the port is other than default (typically TCP ports 860 and 3260).',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly here will force the ReadOnly setting in VolumeMounts. Defaults to false.',
  ),
  'secretRef?': IoK8sApiCoreV1SecretReferenceSchema.describe(
    'secretRef is the CHAP Secret for iSCSI target and initiator authentication',
  ),
  targetPortal: type('string').describe(
    'targetPortal is iSCSI Target Portal. The Portal is either an IP or ip_addr:port if the port is other than default (typically TCP ports 860 and 3260).',
  ),
}).describe(
  'ISCSIPersistentVolumeSource represents an ISCSI disk. ISCSI volumes can only be mounted as read/write once. ISCSI volumes support ownership management and SELinux relabeling.',
)

export type IoK8sApiCoreV1ISCSIPersistentVolumeSource =
  typeof IoK8sApiCoreV1ISCSIPersistentVolumeSourceSchema.infer

export const IoK8sApiCoreV1LocalVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType is the filesystem type to mount. It applies only when the Path is a block device. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". The default value is to auto-select a filesystem if unspecified.',
  ),
  path: type('string').describe(
    'path of the full path to the volume on the node. It can be either a directory or block device (disk, partition, ...).',
  ),
}).describe('Local represents directly-attached storage with node affinity')

export type IoK8sApiCoreV1LocalVolumeSource = typeof IoK8sApiCoreV1LocalVolumeSourceSchema.infer

export const IoK8sApiCoreV1NFSVolumeSourceSchema = type({
  path: type('string').describe(
    'path that is exported by the NFS server. More info: https://kubernetes.io/docs/concepts/storage/volumes#nfs',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly here will force the NFS export to be mounted with read-only permissions. Defaults to false. More info: https://kubernetes.io/docs/concepts/storage/volumes#nfs',
  ),
  server: type('string').describe(
    'server is the hostname or IP address of the NFS server. More info: https://kubernetes.io/docs/concepts/storage/volumes#nfs',
  ),
}).describe(
  'Represents an NFS mount that lasts the lifetime of a pod. NFS volumes do not support ownership management or SELinux relabeling.',
)

export type IoK8sApiCoreV1NFSVolumeSource = typeof IoK8sApiCoreV1NFSVolumeSourceSchema.infer

export const IoK8sApiCoreV1NodeSelectorRequirementSchema = type({
  key: type('string').describe('key is the label key that the selector applies to.'),
  operator: type('string').describe(
    "operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists, DoesNotExist. Gt, and Lt.",
  ),
  'values?': type('string[]').describe(
    'values is an array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty. If the operator is Gt or Lt, the values array must have a single element, which will be interpreted as an integer. This array is replaced during a strategic merge patch.',
  ),
}).describe(
  'A node selector requirement is a selector that contains values, a key, and an operator that relates the key and values.',
)

export type IoK8sApiCoreV1NodeSelectorRequirement =
  typeof IoK8sApiCoreV1NodeSelectorRequirementSchema.infer

export const IoK8sApiCoreV1NodeSelectorTermSchema = type({
  'matchExpressions?': type(IoK8sApiCoreV1NodeSelectorRequirementSchema)
    .array()
    .describe("matchExpressions is a list of node selector requirements by node's labels."),
  'matchFields?': type(IoK8sApiCoreV1NodeSelectorRequirementSchema)
    .array()
    .describe("matchFields is a list of node selector requirements by node's fields."),
}).describe(
  'A null or empty node selector term matches no objects. The requirements of them are ANDed. The TopologySelectorTerm type implements a subset of the NodeSelectorTerm.',
)

export type IoK8sApiCoreV1NodeSelectorTerm = typeof IoK8sApiCoreV1NodeSelectorTermSchema.infer

export const IoK8sApiCoreV1NodeSelectorSchema = type({
  nodeSelectorTerms: type(IoK8sApiCoreV1NodeSelectorTermSchema)
    .array()
    .describe(
      'nodeSelectorTerms is a list of node selector terms. The terms are ORed. Required. A list of node selector terms. The terms are ORed.',
    ),
}).describe(
  'A node selector represents the union of the results of one or more label queries over a set of nodes; that is, it represents the OR of the selectors represented by the node selector terms.',
)

export type IoK8sApiCoreV1NodeSelector = typeof IoK8sApiCoreV1NodeSelectorSchema.infer

export const IoK8sApiCoreV1ObjectReferenceSchema = type({
  'apiVersion?': type('string').describe('apiVersion is API version of the referent.'),
  'fieldPath?': type('string').describe(
    'fieldPath if referring to a piece of an object instead of an entire object, this string should contain a valid JSON/Go field access statement, such as desiredState.manifest.containers[2]. For example, if the object reference is to a container within a pod, this would take on a value like: "spec.containers{name}" (where "name" refers to the name of the container that triggered the event) or if no container name is specified "spec.containers[2]" (container with index 2 in this pod). This syntax is chosen only to have some well-defined way of referencing a part of an object.',
  ),
  'kind?': type('string').describe(
    'kind of the referent. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'name?': type('string').describe(
    'name of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
  ),
  'namespace?': type('string').describe(
    'namespace of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/',
  ),
  'resourceVersion?': type('string').describe(
    'resourceVersion is the specific resourceVersion to which this reference is made, if any. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency',
  ),
  'uid?': type('string').describe(
    'uid of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#uids',
  ),
}).describe(
  'ObjectReference contains enough information to let you inspect or modify the referred object.',
)

export type IoK8sApiCoreV1ObjectReference = typeof IoK8sApiCoreV1ObjectReferenceSchema.infer

export const IoK8sApimachineryPkgApiResourceQuantitySchema = type('string | number').describe(
  'Quantity is a fixed-point representation of a number. It provides convenient marshaling/unmarshaling in JSON and YAML, in addition to String() and AsInt64() accessors.\n\nThe serialization format is:\n\n- `<quantity>`: `<signedNumber><suffix>`\n\n- `<digit>`: `0 | 1 | ... | 9`\n\n- `<digits>`: `<digit> | <digit><digits>`\n\n- `<number>`: `<digits> | <digits>.<digits> | <digits>. | .<digits>`\n\n- `<sign>`: `"+" | "-"`\n\n- `<signedNumber>`: `<number> | <sign><number>`\n\n- `<signedDigits>`: `<digits> | <sign><digits>`\n\n- `<suffix>`: `<binarySI> | <decimalExponent> | <decimalSI>`\n\n- `<binarySI>`: `Ki | Mi | Gi | Ti | Pi | Ei`\n\n- `<decimalSI>`: `n | u | m | "" | k | M | G | T | P | E`\n\n- `<decimalExponent>`: `"e" <signedDigits> | "E" <signedDigits>`\n\nNote that `<suffix>` may be empty, from the `""` case in `<decimalSI>`. For `<binarySI>`, 1024 = 1Ki but 1000 = 1k; I didn\'t choose the capitalization. See http://physics.nist.gov/cuu/Units/binary.html.\n\nA decimal quantity is not capped at 2^63-1 in magnitude, and no quantity is limited to three decimal places: "18446744073709551616" keeps its value, and "1.2345" keeps its precision (String reports it as "1234500u"). Parsing does cap a binarySI quantity, silently, at 2^63-1: "8Ei" parses as 2^63-1. Parsing keeps at most 29 significant digits, enough for any int64 value at nano precision, and rounds any precision beyond this away from zero. Parsing also preserves a value only down to nano, rounding a finer non-zero value away from zero, so "0.9n" becomes "1n". Parsing saturates the exponent to [-2147483647, 2147483647] after accounting for any digits after the decimal point, so "0.01e2147483649" keeps its value but "1e4294967297" parses as 1e2147483647. The int64 accessors round and may overflow on top of that: see Value, MilliValue and ScaledValue.\n\nWhen a Quantity is parsed from a string, it will remember the type of suffix it had, and will use the same type again when it is serialized.\n\nBefore serializing, Quantity will be put in "canonical form". This means that Exponent/suffix will be adjusted up or down (with a corresponding increase or decrease in Mantissa) such that:\n\n- No precision is lost\n\n- No fractional digits will be emitted\n\n- The exponent (or suffix) is as large as possible.\n\nThe sign will be omitted unless the number is negative.\n\nExamples:\n\n- 1.5 will be serialized as "1500m"\n\n- 1.5Gi will be serialized as "1536Mi"\n\nNote that the quantity will NEVER be internally represented by a floating point number. That is the whole point of this exercise.\n\nNon-canonical values will still parse as long as they are well formed, but will be re-emitted in their canonical form. (So always use canonical form, or don\'t diff.)\n\nThis format is intended to make it difficult to use these numbers without writing some sort of special handling code in the hopes that that will cause implementors to also use a fixed point implementation.',
)

export type IoK8sApimachineryPkgApiResourceQuantity =
  typeof IoK8sApimachineryPkgApiResourceQuantitySchema.infer

export const IoK8sApiCoreV1VolumeNodeAffinitySchema = type({
  required: IoK8sApiCoreV1NodeSelectorSchema.describe(
    'required specifies hard node constraints that must be met.',
  ),
}).describe(
  'VolumeNodeAffinity defines constraints that limit what nodes this volume can be accessed from.',
)

export type IoK8sApiCoreV1VolumeNodeAffinity = typeof IoK8sApiCoreV1VolumeNodeAffinitySchema.infer

export const IoK8sApiCoreV1PhotonPersistentDiskVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
  ),
  pdID: type('string').describe('pdID is the ID that identifies Photon Controller persistent disk'),
}).describe('Represents a Photon Controller persistent disk resource.')

export type IoK8sApiCoreV1PhotonPersistentDiskVolumeSource =
  typeof IoK8sApiCoreV1PhotonPersistentDiskVolumeSourceSchema.infer

export const IoK8sApiCoreV1PortworxVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType represents the filesystem type to mount Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs". Implicitly inferred to be "ext4" if unspecified.',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
  ),
  volumeID: type('string').describe('volumeID uniquely identifies a Portworx volume'),
}).describe('PortworxVolumeSource represents a Portworx volume resource.')

export type IoK8sApiCoreV1PortworxVolumeSource =
  typeof IoK8sApiCoreV1PortworxVolumeSourceSchema.infer

export const IoK8sApiCoreV1QuobyteVolumeSourceSchema = type({
  'group?': type('string').describe('group to map volume access to Default is no group'),
  'readOnly?': type('boolean').describe(
    'readOnly here will force the Quobyte volume to be mounted with read-only permissions. Defaults to false.',
  ),
  registry: type('string').describe(
    'registry represents a single or multiple Quobyte Registry services specified as a string as host:port pair (multiple entries are separated with commas) which acts as the central registry for volumes',
  ),
  'tenant?': type('string').describe(
    'tenant owning the given Quobyte volume in the Backend Used with dynamically provisioned Quobyte volumes, value is set by the plugin',
  ),
  'user?': type('string').describe('user to map volume access to Defaults to serivceaccount user'),
  volume: type('string').describe(
    'volume is a string that references an already created Quobyte volume by name.',
  ),
}).describe(
  'Represents a Quobyte mount that lasts the lifetime of a pod. Quobyte volumes do not support ownership management or SELinux relabeling.',
)

export type IoK8sApiCoreV1QuobyteVolumeSource = typeof IoK8sApiCoreV1QuobyteVolumeSourceSchema.infer

export const IoK8sApiCoreV1RBDPersistentVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType is the filesystem type of the volume that you want to mount. Tip: Ensure that the filesystem type is supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://kubernetes.io/docs/concepts/storage/volumes#rbd',
  ),
  image: type('string').describe(
    'image is the rados image name. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
  ),
  'keyring?': type('string').describe(
    'keyring is the path to key ring for RBDUser. Default is /etc/ceph/keyring. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
  ),
  monitors: type('string[]').describe(
    'monitors is a collection of Ceph monitors. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
  ),
  'pool?': type('string').describe(
    'pool is the rados pool name. Default is rbd. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly here will force the ReadOnly setting in VolumeMounts. Defaults to false. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
  ),
  'secretRef?': IoK8sApiCoreV1SecretReferenceSchema.describe(
    'secretRef is name of the authentication secret for RBDUser. If provided overrides keyring. Default is nil. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
  ),
  'user?': type('string').describe(
    'user is the rados user name. Default is admin. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
  ),
}).describe(
  'Represents a Rados Block Device mount that lasts the lifetime of a pod. RBD volumes support ownership management and SELinux relabeling.',
)

export type IoK8sApiCoreV1RBDPersistentVolumeSource =
  typeof IoK8sApiCoreV1RBDPersistentVolumeSourceSchema.infer

export const IoK8sApiCoreV1ScaleIOPersistentVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Default is "xfs"',
  ),
  gateway: type('string').describe('gateway is the host address of the ScaleIO API Gateway.'),
  'protectionDomain?': type('string').describe(
    'protectionDomain is the name of the ScaleIO Protection Domain for the configured storage.',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
  ),
  'secretRef?': IoK8sApiCoreV1SecretReferenceSchema.describe(
    'secretRef references to the secret for ScaleIO user and other sensitive information. If this is not provided, Login operation will fail.',
  ),
  'sslEnabled?': type('boolean').describe(
    'sslEnabled is the flag to enable/disable SSL communication with Gateway, default false',
  ),
  'storageMode?': type('string').describe(
    'storageMode indicates whether the storage for a volume should be ThickProvisioned or ThinProvisioned. Default is ThinProvisioned.',
  ),
  'storagePool?': type('string').describe(
    'storagePool is the ScaleIO Storage Pool associated with the protection domain.',
  ),
  system: type('string').describe(
    'system is the name of the storage system as configured in ScaleIO.',
  ),
  volumeName: type('string').describe(
    'volumeName is the name of a volume already created in the ScaleIO system that is associated with this volume source.',
  ),
}).describe('ScaleIOPersistentVolumeSource represents a persistent ScaleIO volume')

export type IoK8sApiCoreV1ScaleIOPersistentVolumeSource =
  typeof IoK8sApiCoreV1ScaleIOPersistentVolumeSourceSchema.infer

export const IoK8sApiCoreV1StorageOSPersistentVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
  ),
  'secretRef?': IoK8sApiCoreV1ObjectReferenceSchema.describe(
    'secretRef specifies the secret to use for obtaining the StorageOS API credentials.  If not specified, default values will be attempted.',
  ),
  volumeName: type('string').describe(
    'volumeName is the human-readable name of the StorageOS volume.  Volume names are only unique within a namespace.',
  ),
  'volumeNamespace?': type('string').describe(
    'volumeNamespace specifies the scope of the volume within StorageOS.  If no namespace is specified then the Pod\'s namespace will be used.  This allows the Kubernetes name scoping to be mirrored within StorageOS for tighter integration. Set VolumeName to any name to override the default behaviour. Set to "default" if you are not using namespaces within StorageOS. Namespaces that do not pre-exist within StorageOS will be created.',
  ),
}).describe('Represents a StorageOS persistent volume resource.')

export type IoK8sApiCoreV1StorageOSPersistentVolumeSource =
  typeof IoK8sApiCoreV1StorageOSPersistentVolumeSourceSchema.infer

export const IoK8sApiCoreV1VsphereVirtualDiskVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType is filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
  ),
  'storagePolicyID?': type('string').describe(
    'storagePolicyID is the storage Policy Based Management (SPBM) profile ID associated with the StoragePolicyName.',
  ),
  'storagePolicyName?': type('string').describe(
    'storagePolicyName is the storage Policy Based Management (SPBM) profile name.',
  ),
  volumePath: type('string').describe('volumePath is the path that identifies vSphere volume vmdk'),
}).describe('Represents a vSphere volume resource.')

export type IoK8sApiCoreV1VsphereVirtualDiskVolumeSource =
  typeof IoK8sApiCoreV1VsphereVirtualDiskVolumeSourceSchema.infer

export const IoK8sApiCoreV1PersistentVolumeSpecSchema = type({
  'accessModes?': type('string[]').describe(
    'accessModes contains all ways the volume can be mounted. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#access-modes',
  ),
  'awsElasticBlockStore?': IoK8sApiCoreV1AWSElasticBlockStoreVolumeSourceSchema.describe(
    "awsElasticBlockStore represents an AWS Disk resource that is attached to a kubelet's host machine and then exposed to the pod.\n\nDeprecated: AWSElasticBlockStore is deprecated. All operations for the in-tree awsElasticBlockStore type are redirected to the ebs.csi.aws.com CSI driver. More info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore",
  ),
  'azureDisk?': IoK8sApiCoreV1AzureDiskVolumeSourceSchema.describe(
    'azureDisk represents an Azure Data Disk mount on the host and bind mount to the pod.\n\nDeprecated: AzureDisk is deprecated. All operations for the in-tree azureDisk type are redirected to the disk.csi.azure.com CSI driver.',
  ),
  'azureFile?': IoK8sApiCoreV1AzureFilePersistentVolumeSourceSchema.describe(
    'azureFile represents an Azure File Service mount on the host and bind mount to the pod.\n\nDeprecated: AzureFile is deprecated. All operations for the in-tree azureFile type are redirected to the file.csi.azure.com CSI driver.',
  ),
  'capacity?': type({ '[string]': IoK8sApimachineryPkgApiResourceQuantitySchema }).describe(
    "capacity is the description of the persistent volume's resources and capacity. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#capacity",
  ),
  'cephfs?': IoK8sApiCoreV1CephFSPersistentVolumeSourceSchema.describe(
    "cephfs represents a Ceph FS mount on the host that shares a pod's lifetime.\n\nDeprecated: CephFS is deprecated and the in-tree cephfs type is no longer supported.",
  ),
  'cinder?': IoK8sApiCoreV1CinderPersistentVolumeSourceSchema.describe(
    'cinder represents a cinder volume attached and mounted on kubelets host machine.\n\nDeprecated: Cinder is deprecated. All operations for the in-tree cinder type are redirected to the cinder.csi.openstack.org CSI driver. More info: https://examples.k8s.io/mysql-cinder-pd/README.md',
  ),
  'claimRef?': IoK8sApiCoreV1ObjectReferenceSchema.describe(
    'claimRef is part of a bi-directional binding between PersistentVolume and PersistentVolumeClaim. Expected to be non-nil when bound. claim.VolumeName is the authoritative bind between PV and PVC. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#binding',
  ),
  'csi?': IoK8sApiCoreV1CSIPersistentVolumeSourceSchema.describe(
    'csi represents storage that is handled by an external CSI driver.',
  ),
  'fc?': IoK8sApiCoreV1FCVolumeSourceSchema.describe(
    "fc represents a Fibre Channel resource that is attached to a kubelet's host machine and then exposed to the pod.",
  ),
  'flexVolume?': IoK8sApiCoreV1FlexPersistentVolumeSourceSchema.describe(
    'flexVolume represents a generic volume resource that is provisioned/attached using an exec based plugin.\n\nDeprecated: FlexVolume is deprecated. Consider using a CSIDriver instead.',
  ),
  'flocker?': IoK8sApiCoreV1FlockerVolumeSourceSchema.describe(
    "flocker represents a Flocker volume attached to a kubelet's host machine and exposed to the pod for its usage. This depends on the Flocker control service being running.\n\nDeprecated: Flocker is deprecated and the in-tree flocker type is no longer supported.",
  ),
  'gcePersistentDisk?': IoK8sApiCoreV1GCEPersistentDiskVolumeSourceSchema.describe(
    "gcePersistentDisk represents a GCE Disk resource that is attached to a kubelet's host machine and then exposed to the pod. Provisioned by an admin.\n\nDeprecated: GCEPersistentDisk is deprecated. All operations for the in-tree gcePersistentDisk type are redirected to the pd.csi.storage.gke.io CSI driver. More info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk",
  ),
  'glusterfs?': IoK8sApiCoreV1GlusterfsPersistentVolumeSourceSchema.describe(
    'glusterfs represents a Glusterfs volume that is attached to a host and exposed to the pod. Provisioned by an admin.\n\nDeprecated: Glusterfs is deprecated and the in-tree glusterfs type is no longer supported. More info: https://examples.k8s.io/volumes/glusterfs/README.md',
  ),
  'hostPath?': IoK8sApiCoreV1HostPathVolumeSourceSchema.describe(
    'hostPath represents a directory on the host. Provisioned by a developer or tester. This is useful for single-node development and testing only! On-host storage is not supported in any way and WILL NOT WORK in a multi-node cluster. More info: https://kubernetes.io/docs/concepts/storage/volumes#hostpath',
  ),
  'iscsi?': IoK8sApiCoreV1ISCSIPersistentVolumeSourceSchema.describe(
    "iscsi represents an ISCSI Disk resource that is attached to a kubelet's host machine and then exposed to the pod. Provisioned by an admin.",
  ),
  'local?': IoK8sApiCoreV1LocalVolumeSourceSchema.describe(
    'local represents directly-attached storage with node affinity',
  ),
  'mountOptions?': type('string[]').describe(
    'mountOptions is the list of mount options, e.g. ["ro", "soft"]. Not validated - mount will simply fail if one is invalid. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes/#mount-options',
  ),
  'nfs?': IoK8sApiCoreV1NFSVolumeSourceSchema.describe(
    'nfs represents an NFS mount on the host. Provisioned by an admin. More info: https://kubernetes.io/docs/concepts/storage/volumes#nfs',
  ),
  'nodeAffinity?': IoK8sApiCoreV1VolumeNodeAffinitySchema.describe(
    'nodeAffinity defines constraints that limit what nodes this volume can be accessed from. This field influences the scheduling of pods that use this volume. This field is mutable if MutablePVNodeAffinity feature gate is enabled.',
  ),
  'persistentVolumeReclaimPolicy?': type('string').describe(
    'persistentVolumeReclaimPolicy defines what happens to a persistent volume when released from its claim. Valid options are Retain (default for manually created PersistentVolumes), Delete (default for dynamically provisioned PersistentVolumes), and Recycle (deprecated). Recycle must be supported by the volume plugin underlying this PersistentVolume. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#reclaiming',
  ),
  'photonPersistentDisk?': IoK8sApiCoreV1PhotonPersistentDiskVolumeSourceSchema.describe(
    'photonPersistentDisk represents a PhotonController persistent disk attached and mounted on kubelets host machine.\n\nDeprecated: PhotonPersistentDisk is deprecated and the in-tree photonPersistentDisk type is no longer supported.',
  ),
  'portworxVolume?': IoK8sApiCoreV1PortworxVolumeSourceSchema.describe(
    'portworxVolume represents a portworx volume attached and mounted on kubelets host machine.\n\nDeprecated: PortworxVolume is deprecated. All operations for the in-tree portworxVolume type are redirected to the pxd.portworx.com CSI driver.',
  ),
  'quobyte?': IoK8sApiCoreV1QuobyteVolumeSourceSchema.describe(
    "quobyte represents a Quobyte mount on the host that shares a pod's lifetime.\n\nDeprecated: Quobyte is deprecated and the in-tree quobyte type is no longer supported.",
  ),
  'rbd?': IoK8sApiCoreV1RBDPersistentVolumeSourceSchema.describe(
    "rbd represents a Rados Block Device mount on the host that shares a pod's lifetime.\n\nDeprecated: RBD is deprecated and the in-tree rbd type is no longer supported. More info: https://examples.k8s.io/volumes/rbd/README.md",
  ),
  'scaleIO?': IoK8sApiCoreV1ScaleIOPersistentVolumeSourceSchema.describe(
    'scaleIO represents a ScaleIO persistent volume attached and mounted on Kubernetes nodes.\n\nDeprecated: ScaleIO is deprecated and the in-tree scaleIO type is no longer supported.',
  ),
  'storageClassName?': type('string').describe(
    'storageClassName is the name of StorageClass to which this persistent volume belongs. Empty value means that this volume does not belong to any StorageClass.',
  ),
  'storageos?': IoK8sApiCoreV1StorageOSPersistentVolumeSourceSchema.describe(
    "storageos represents a StorageOS volume that is attached to the kubelet's host machine and mounted into the pod.\n\nDeprecated: StorageOS is deprecated and the in-tree storageos type is no longer supported. More info: https://examples.k8s.io/volumes/storageos/README.md",
  ),
  'volumeAttributesClassName?': type('string').describe(
    'volumeAttributesClassName is the name of VolumeAttributesClass to which this persistent volume belongs. Empty value is not allowed. When this field is not set, it indicates that this volume does not belong to any VolumeAttributesClass. This field is mutable and can be changed by the CSI driver after a volume has been updated successfully to a new class. For an unbound PersistentVolume, the volumeAttributesClassName will be matched with unbound PersistentVolumeClaims during the binding process.',
  ),
  'volumeMode?': type('string').describe(
    'volumeMode defines if a volume is intended to be used with a formatted filesystem or to remain in raw block state. Value of Filesystem is implied when not included in spec.',
  ),
  'vsphereVolume?': IoK8sApiCoreV1VsphereVirtualDiskVolumeSourceSchema.describe(
    'vsphereVolume represents a vSphere volume attached and mounted on kubelets host machine.\n\nDeprecated: VsphereVolume is deprecated. All operations for the in-tree vsphereVolume type are redirected to the csi.vsphere.vmware.com CSI driver.',
  ),
}).describe('PersistentVolumeSpec is the specification of a persistent volume.')

export type IoK8sApiCoreV1PersistentVolumeSpec =
  typeof IoK8sApiCoreV1PersistentVolumeSpecSchema.infer

export const IoK8sApiCoreV1TopologySelectorLabelRequirementSchema = type({
  key: type('string').describe('key is the label key that the selector applies to.'),
  values: type('string[]').describe(
    'values is an array of string values. One value must match the label to be selected. Each entry in values is ORed.',
  ),
}).describe(
  'A topology selector requirement is a selector that matches given label. This is an alpha feature and may change in the future.',
)

export type IoK8sApiCoreV1TopologySelectorLabelRequirement =
  typeof IoK8sApiCoreV1TopologySelectorLabelRequirementSchema.infer

export const IoK8sApiCoreV1TopologySelectorTermSchema = type({
  'matchLabelExpressions?': type(IoK8sApiCoreV1TopologySelectorLabelRequirementSchema)
    .array()
    .describe(
      'matchLabelExpressions is a list of topology selector requirements by labels. Usage: Fields of type []TopologySelectorTerm must be listType=atomic. A list of topology selector requirements by labels.',
    ),
}).describe(
  'A topology selector term represents the result of label queries. A null or empty topology selector term matches no objects. The requirements of them are ANDed. It provides a subset of functionality as NodeSelectorTerm. This is an alpha feature and may change in the future.',
)

export type IoK8sApiCoreV1TopologySelectorTerm =
  typeof IoK8sApiCoreV1TopologySelectorTermSchema.infer

export const IoK8sApimachineryPkgApisMetaV1TimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'Time is a wrapper around time.Time which supports correct marshaling to YAML and JSON.  Wrappers are provided for many of the factory methods that the time package offers.',
)

export type IoK8sApimachineryPkgApisMetaV1Time =
  typeof IoK8sApimachineryPkgApisMetaV1TimeSchema.infer

export const IoK8sApimachineryPkgApisMetaV1FieldsV1Schema = type({}).describe(
  "FieldsV1 stores a set of fields in a data structure like a Trie, in JSON format.\n\nEach key is either a '.' representing the field itself, and will always map to an empty set, or a string representing a sub-field or item. The string will follow one of these four formats: 'f:<name>', where <name> is the name of a field in a struct, or key in a map 'v:<value>', where <value> is the exact json formatted value of a list item 'i:<index>', where <index> is position of a item in a list 'k:<keys>', where <keys> is a map of  a list item's key fields to their unique values If a key maps to an empty Fields value, the field that key represents is part of the set.\n\nThe exact format is defined in sigs.k8s.io/structured-merge-diff",
)

export type IoK8sApimachineryPkgApisMetaV1FieldsV1 =
  typeof IoK8sApimachineryPkgApisMetaV1FieldsV1Schema.infer

export const IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the version of this resource that this field set applies to. The format is "group/version" just like the top-level APIVersion field. It is necessary to track the version of a field set because it cannot be automatically converted.',
  ),
  'fieldsType?': type('string').describe(
    'FieldsType is the discriminator for the different fields format and version. There is currently only one possible value: "FieldsV1"',
  ),
  'fieldsV1?': IoK8sApimachineryPkgApisMetaV1FieldsV1Schema.describe(
    'FieldsV1 holds the first JSON version format as described in the "FieldsV1" type.',
  ),
  'manager?': type('string').describe(
    'Manager is an identifier of the workflow managing these fields.',
  ),
  'operation?': type('string').describe(
    "Operation is the type of operation which lead to this ManagedFieldsEntry being created. The only valid values for this field are 'Apply' and 'Update'.",
  ),
  'subresource?': type('string').describe(
    'Subresource is the name of the subresource used to update that object, or empty string if the object was updated through the main resource. The value of this field is used to distinguish between managers, even if they share the same name. For example, a status update will be distinct from a regular update using the same manager name. Note that the APIVersion field is not related to the Subresource field and it always corresponds to the version of the main resource.',
  ),
  'time?': IoK8sApimachineryPkgApisMetaV1TimeSchema.describe(
    'Time is the timestamp of when the ManagedFields entry was added. The timestamp will also be updated if a field is added, the manager changes any of the owned fields value or removes a field. The timestamp does not update when a field is removed from the entry because another manager took it over.',
  ),
}).describe(
  'ManagedFieldsEntry is a workflow-id, a FieldSet and the group version of the resource that the fieldset applies to.',
)

export type IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntry =
  typeof IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema.infer

export const IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema = type({
  apiVersion: type('string').describe('API version of the referent.'),
  'blockOwnerDeletion?': type('boolean').describe(
    'If true, AND if the owner has the "foregroundDeletion" finalizer, then the owner cannot be deleted from the key-value store until this reference is removed. See https://kubernetes.io/docs/concepts/architecture/garbage-collection/#foreground-deletion for how the garbage collector interacts with this field and enforces the foreground deletion. Defaults to false. To set this field, a user needs "delete" permission of the owner, otherwise 422 (Unprocessable Entity) will be returned.',
  ),
  'controller?': type('boolean').describe(
    'If true, this reference points to the managing controller.',
  ),
  kind: type('string').describe(
    'Kind of the referent. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  name: type('string').describe(
    'Name of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names',
  ),
  uid: type('string').describe(
    'UID of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
  ),
}).describe(
  'OwnerReference contains enough information to let you identify an owning object. An owning object must be in the same namespace as the dependent, or be cluster-scoped, so there is no namespace field.',
)

export type IoK8sApimachineryPkgApisMetaV1OwnerReference =
  typeof IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema.infer

export const IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema = type({
  'annotations?': type({ '[string]': 'string' }).describe(
    'Annotations is an unstructured key value map stored with a resource that may be set by external tools to store and retrieve arbitrary metadata. They are not queryable and should be preserved when modifying objects. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations',
  ),
  'creationTimestamp?': IoK8sApimachineryPkgApisMetaV1TimeSchema.describe(
    'CreationTimestamp is a timestamp representing the server time when this object was created. It is not guaranteed to be set in happens-before order across separate operations. Clients may not set this value. It is represented in RFC3339 form and is in UTC.\n\nPopulated by the system. Read-only. Null for lists. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
  ),
  'deletionGracePeriodSeconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Number of seconds allowed for this object to gracefully terminate before it will be removed from the system. Only set when deletionTimestamp is also set. May only be shortened. Read-only.',
    ),
  'deletionTimestamp?': IoK8sApimachineryPkgApisMetaV1TimeSchema.describe(
    'DeletionTimestamp is RFC 3339 date and time at which this resource will be deleted. This field is set by the server when a graceful deletion is requested by the user, and is not directly settable by a client. The resource is expected to be deleted (no longer visible from resource lists, and not reachable by name) after the time in this field, once the finalizers list is empty. As long as the finalizers list contains items, deletion is blocked. Once the deletionTimestamp is set, this value may not be unset or be set further into the future, although it may be shortened or the resource may be deleted prior to this time. For example, a user may request that a pod is deleted in 30 seconds. The Kubelet will react by sending a graceful termination signal to the containers in the pod. After that 30 seconds, the Kubelet will send a hard termination signal (SIGKILL) to the container and after cleanup, remove the pod from the API. In the presence of network partitions, this object may still exist after this timestamp, until an administrator or automated process can determine the resource is fully terminated. If not set, graceful deletion of the object has not been requested.\n\nPopulated by the system when a graceful deletion is requested. Read-only. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
  ),
  'finalizers?': type('string[]').describe(
    'Must be empty before the object is deleted from the registry. Each entry is an identifier for the responsible component that will remove the entry from the list. If the deletionTimestamp of the object is non-nil, entries in this list can only be removed. Finalizers may be processed and removed in any order.  Order is NOT enforced because it introduces significant risk of stuck finalizers. finalizers is a shared field, any actor with permission can reorder it. If the finalizer list is processed in order, then this can lead to a situation in which the component responsible for the first finalizer in the list is waiting for a signal (field value, external system, or other) produced by a component responsible for a finalizer later in the list, resulting in a deadlock. Without enforced ordering finalizers are free to order amongst themselves and are not vulnerable to ordering changes in the list.',
  ),
  'generateName?': type('string').describe(
    'GenerateName is an optional prefix, used by the server, to generate a unique name ONLY IF the Name field has not been provided. If this field is used, the name returned to the client will be different than the name passed. This value will also be combined with a unique suffix. The provided value has the same validation rules as the Name field, and may be truncated by the length of the suffix required to make the value unique on the server.\n\nIf this field is specified and the generated name exists, the server will return a 409.\n\nApplied only if Name is not specified. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#idempotency',
  ),
  'generation?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'A sequence number representing a specific generation of the desired state. Populated by the system. Read-only.',
    ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Map of string keys and values that can be used to organize and categorize (scope and select) objects. May match selectors of replication controllers and services. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels',
  ),
  'managedFields?': type(IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema)
    .array()
    .describe(
      "ManagedFields maps workflow-id and version to the set of fields that are managed by that workflow. This is mostly for internal housekeeping, and users typically shouldn't need to set or understand this field. A workflow can be the user's name, a controller's name, or the name of a specific apply path like \"ci-cd\". The set of fields is always in the version that the workflow used when modifying the object.",
    ),
  'name?': type('string').describe(
    'Name must be unique within a namespace. Is required when creating resources, although some resources may allow a client to request the generation of an appropriate name automatically. Name is primarily intended for creation idempotence and configuration definition. Cannot be updated. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names',
  ),
  'namespace?': type('string').describe(
    'Namespace defines the space within which each name must be unique. An empty namespace is equivalent to the "default" namespace, but "default" is the canonical representation. Not all objects are required to be scoped to a namespace - the value of this field for those objects will be empty.\n\nMust be a DNS_LABEL. Cannot be updated. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces',
  ),
  'ownerReferences?': type(IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema)
    .array()
    .describe(
      'List of objects depended by this object. If ALL objects in the list have been deleted, this object will be garbage collected. If this object is managed by a controller, then an entry in this list will point to this controller, with the controller field set to true. There cannot be more than one managing controller.',
    ),
  'resourceVersion?': type('string').describe(
    'An opaque value that represents the internal version of this object that can be used by clients to determine when objects have changed. May be used for optimistic concurrency, change detection, and the watch operation on a resource or set of resources. Clients must treat these values as opaque and passed unmodified back to the server. They may only be valid for a particular resource or set of resources.\n\nPopulated by the system. Read-only. Value must be treated as opaque by clients and . More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency',
  ),
  'selfLink?': type('string').describe(
    'Deprecated: selfLink is a legacy read-only field that is no longer populated by the system.',
  ),
  'uid?': type('string').describe(
    'UID is the unique in time and space value for this object. It is typically generated by the server on successful creation of a resource and is not allowed to change on PUT operations.\n\nPopulated by the system. Read-only. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
  ),
}).describe(
  'ObjectMeta is metadata that all persisted resources must have, which includes all objects users must create.',
)

export type IoK8sApimachineryPkgApisMetaV1ObjectMeta =
  typeof IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.infer

export const IoK8sApiStorageV1TokenRequestSchema = type({
  'audience?': type('string').describe(
    'audience is the intended audience of the token in "TokenRequestSpec". It will default to the audiences of kube apiserver.',
  ),
  'expirationSeconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'expirationSeconds is the duration of validity of the token in "TokenRequestSpec". It has the same default value of "ExpirationSeconds" in "TokenRequestSpec".',
    ),
}).describe('TokenRequest contains parameters of a service account token.')

export type IoK8sApiStorageV1TokenRequest = typeof IoK8sApiStorageV1TokenRequestSchema.infer

export const IoK8sApiStorageV1CSIDriverSpecSchema = type({
  'attachRequired?': type('boolean').describe(
    'attachRequired indicates this CSI volume driver requires an attach operation (because it implements the CSI ControllerPublishVolume() method), and that the Kubernetes attach detach controller should call the attach volume interface which checks the volumeattachment status and waits until the volume is attached before proceeding to mounting. The CSI external-attacher coordinates with CSI volume driver and updates the volumeattachment status when the attach operation is complete. If the value is specified to false, the attach operation will be skipped. Otherwise the attach operation will be called.\n\nThis field is immutable.',
  ),
  'fsGroupPolicy?': type('string').describe(
    "fsGroupPolicy defines if the underlying volume supports changing ownership and permission of the volume before being mounted. Refer to the specific FSGroupPolicy values for additional details.\n\nThis field was immutable in Kubernetes < 1.29 and now is mutable.\n\nDefaults to ReadWriteOnceWithFSType, which will examine each volume to determine if Kubernetes should modify ownership and permissions of the volume. With the default policy the defined fsGroup will only be applied if a fstype is defined and the volume's access mode contains ReadWriteOnce.",
  ),
  'nodeAllocatableUpdatePeriodSeconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'nodeAllocatableUpdatePeriodSeconds specifies the interval between periodic updates of the CSINode allocatable capacity for this driver. When set, both periodic updates and updates triggered by capacity-related failures are enabled. If not set, no updates occur (neither periodic nor upon detecting capacity-related failures), and the allocatable.count remains static. The minimum allowed value for this field is 10 seconds.\n\nThis feature requires the MutableCSINodeAllocatableCount feature gate to be enabled.\n\nThis field is mutable.',
    ),
  'podInfoOnMount?': type('boolean').describe(
    'podInfoOnMount indicates this CSI volume driver requires additional pod information (like podName, podUID, etc.) during mount operations, if set to true. If set to false, pod information will not be passed on mount. Default is false.\n\nThe CSI driver specifies podInfoOnMount as part of driver deployment. If true, Kubelet will pass pod information as VolumeContext in the CSI NodePublishVolume() calls. The CSI driver is responsible for parsing and validating the information passed in as VolumeContext.\n\nThe following VolumeContext will be passed if podInfoOnMount is set to true. This list might grow, but the prefix will be used. "csi.storage.k8s.io/pod.name": pod.Name "csi.storage.k8s.io/pod.namespace": pod.Namespace "csi.storage.k8s.io/pod.uid": string(pod.UID) "csi.storage.k8s.io/ephemeral": "true" if the volume is an ephemeral inline volume\n                                defined by a CSIVolumeSource, otherwise "false"\n\n"csi.storage.k8s.io/ephemeral" is a new feature in Kubernetes 1.16. It is only required for drivers which support both the "Persistent" and "Ephemeral" VolumeLifecycleMode. Other drivers can leave pod info disabled and/or ignore this field. As Kubernetes 1.15 doesn\'t support this field, drivers can only support one mode when deployed on such a cluster and the deployment determines which mode that is, for example via a command line parameter of the driver.\n\nThis field was immutable in Kubernetes < 1.29 and now is mutable.',
  ),
  'preventPodSchedulingIfMissing?': type('boolean').describe(
    'preventPodSchedulingIfMissing indicates that the CSI driver wants to prevent pod scheduling if the CSI driver on the node is missing.\n\nEnabling this option will prevent the scheduler (or any other component which embeds default scheduler such as cluster-autoscaler) from scheduling pods to nodes where CSI driver is not installed.\n\nFor components(such as cluster-autoscaler) that embed the scheduler and run pod placement simulations using scheduler plugins, they MUST be aware of CSI driver registration information via CSINode object. They must create simulated CSINode objects in addition to Node objects during scheduling simulation, otherwise if PreventPodSchedulingIfMissing is enabled globally for CSIDriver object, any newly created node may be rejected by the scheduler because of missing CSI driver information from the node.\n\nThis is a beta feature and requires the VolumeLimitScaling feature gate to be enabled. Default is "false".',
  ),
  'requiresRepublish?': type('boolean').describe(
    'requiresRepublish indicates the CSI driver wants `NodePublishVolume` being periodically called to reflect any possible change in the mounted volume. This field defaults to false.\n\nNote: After a successful initial NodePublishVolume call, subsequent calls to NodePublishVolume should only update the contents of the volume. New mount points will not be seen by a running container.',
  ),
  'seLinuxMount?': type('boolean').describe(
    'seLinuxMount specifies if the CSI driver supports "-o context" mount option.\n\nWhen "true", the CSI driver must ensure that all volumes provided by this CSI driver can be mounted separately with different `-o context` options. This is typical for storage backends that provide volumes as filesystems on block devices or as independent shared volumes. Kubernetes will call NodeStage / NodePublish with "-o context=xyz" mount option when mounting a ReadWriteOncePod volume used in Pod that has explicitly set SELinux context. In the future, it may be expanded to other volume AccessModes. In any case, Kubernetes will ensure that the volume is mounted only with a single SELinux context.\n\nWhen "false", Kubernetes won\'t pass any special SELinux mount options to the driver. This is typical for volumes that represent subdirectories of a bigger shared filesystem.\n\nDefault is "false".',
  ),
  'serviceAccountTokenInSecrets?': type('boolean').describe(
    'serviceAccountTokenInSecrets is an opt-in for CSI drivers to indicate that service account tokens should be passed via the Secrets field in NodePublishVolumeRequest instead of the VolumeContext field. The CSI specification provides a dedicated Secrets field for sensitive information like tokens, which is the appropriate mechanism for handling credentials. This addresses security concerns where sensitive tokens were being logged as part of volume context.\n\nWhen "true", kubelet will pass the tokens only in the Secrets field with the key "csi.storage.k8s.io/serviceAccount.tokens". The CSI driver must be updated to read tokens from the Secrets field instead of VolumeContext.\n\nWhen "false" or not set, kubelet will pass the tokens in VolumeContext with the key "csi.storage.k8s.io/serviceAccount.tokens" (existing behavior). This maintains backward compatibility with existing CSI drivers.\n\nThis field can only be set when TokenRequests is configured. The API server will reject CSIDriver specs that set this field without TokenRequests.\n\nDefault behavior if unset is to pass tokens in the VolumeContext field.',
  ),
  'storageCapacity?': type('boolean').describe(
    'storageCapacity indicates that the CSI volume driver wants pod scheduling to consider the storage capacity that the driver deployment will report by creating CSIStorageCapacity objects with capacity information, if set to true.\n\nThe check can be enabled immediately when deploying a driver. In that case, provisioning new volumes with late binding will pause until the driver deployment has published some suitable CSIStorageCapacity object.\n\nAlternatively, the driver can be deployed with the field unset or false and it can be flipped later when storage capacity information has been published.\n\nThis field was immutable in Kubernetes <= 1.22 and now is mutable.',
  ),
  'tokenRequests?': type(IoK8sApiStorageV1TokenRequestSchema)
    .array()
    .describe(
      'tokenRequests indicates the CSI driver needs pods\' service account tokens it is mounting volume for to do necessary authentication. Kubelet will pass the tokens in VolumeContext in the CSI NodePublishVolume calls. The CSI driver should parse and validate the following VolumeContext: "csi.storage.k8s.io/serviceAccount.tokens": {\n  "<audience>": {\n    "token": <token>,\n    "expirationTimestamp": <expiration timestamp in RFC3339>,\n  },\n  ...\n}\n\nNote: Audience in each TokenRequest should be different and at most one token is empty string. To receive a new token after expiry, RequiresRepublish can be used to trigger NodePublishVolume periodically.',
    ),
  'volumeLifecycleModes?': type('string[]').describe(
    'volumeLifecycleModes defines what kind of volumes this CSI volume driver supports. The default if the list is empty is "Persistent", which is the usage defined by the CSI specification and implemented in Kubernetes via the usual PV/PVC mechanism.\n\nThe other mode is "Ephemeral". In this mode, volumes are defined inline inside the pod spec with CSIVolumeSource and their lifecycle is tied to the lifecycle of that pod. A driver has to be aware of this because it is only going to get a NodePublishVolume call for such a volume.\n\nFor more information about implementing this mode, see https://kubernetes-csi.github.io/docs/ephemeral-local-volumes.html A driver can support one or more of these modes and more modes may be added in the future.\n\nThis field is beta. This field is immutable.',
  ),
}).describe('CSIDriverSpec is the specification of a CSIDriver.')

export type IoK8sApiStorageV1CSIDriverSpec = typeof IoK8sApiStorageV1CSIDriverSpecSchema.infer

export const IoK8sApiStorageV1CSIDriverSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    'metadata is the standard object metadata. metadata.Name indicates the name of the CSI driver that this object refers to; it MUST be the same name returned by the CSI GetPluginName() call for that driver. The driver name must be 63 characters or less, beginning and ending with an alphanumeric character ([a-z0-9A-Z]) with dashes (-), dots (.), and alphanumerics between. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
  ),
  'spec?': IoK8sApiStorageV1CSIDriverSpecSchema.describe(
    'spec represents the specification of the CSI Driver.',
  ),
}).describe(
  'CSIDriver captures information about a Container Storage Interface (CSI) volume driver deployed on the cluster. Kubernetes attach detach controller uses this object to determine whether attach is required. Kubelet uses this object to determine whether pod information needs to be passed on mount. CSIDriver objects are non-namespaced.',
)

export type IoK8sApiStorageV1CSIDriver = typeof IoK8sApiStorageV1CSIDriverSchema.infer

export const IoK8sApimachineryPkgApisMetaV1ShardInfoSchema = type({
  selector: type('string').describe(
    'selector is the shard selector string from the request, echoed back so clients can verify which shard they received and merge responses from multiple shards.',
  ),
}).describe(
  'ShardInfo describes the shard selector that was applied to produce a list response. Its presence on a list response indicates the list is a filtered subset.',
)

export type IoK8sApimachineryPkgApisMetaV1ShardInfo =
  typeof IoK8sApimachineryPkgApisMetaV1ShardInfoSchema.infer

export const IoK8sApimachineryPkgApisMetaV1ListMetaSchema = type({
  'continue?': type('string').describe(
    'continue may be set if the user set a limit on the number of items returned, and indicates that the server has more data available. The value is opaque and may be used to issue another request to the endpoint that served this list to retrieve the next set of available objects. Continuing a consistent list may not be possible if the server configuration has changed or more than a few minutes have passed. The resourceVersion field returned when using this continue value will be identical to the value in the first response, unless you have received this token from an error message.',
  ),
  'remainingItemCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'remainingItemCount is the number of subsequent items in the list which are not included in this list response. If the list request contained label or field selectors, then the number of remaining items is unknown and the field will be left unset and omitted during serialization. If the list is complete (either because it is not chunking or because this is the last chunk), then there are no more remaining items and this field will be left unset and omitted during serialization. Servers older than v1.15 do not set this field. The intended use of the remainingItemCount is *estimating* the size of a collection. Clients should not rely on the remainingItemCount to be set or to be exact.',
    ),
  'resourceVersion?': type('string').describe(
    "String that identifies the server's internal version of this object that can be used by clients to determine when objects have changed. Value must be treated as opaque by clients and passed unmodified back to the server. Populated by the system. Read-only. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency",
  ),
  'selfLink?': type('string').describe(
    'Deprecated: selfLink is a legacy read-only field that is no longer populated by the system.',
  ),
  'shardInfo?': IoK8sApimachineryPkgApisMetaV1ShardInfoSchema.describe(
    'shardInfo is set when the list is a filtered subset of the full collection, as selected by a shard selector on the request. It echoes back the selector so clients can verify which shard they received and merge sharded responses. Clients should not cache sharded list responses as a full representation of the collection.\n\nThis is a beta field and is enabled by default via the ShardedListAndWatch feature gate.',
  ),
}).describe(
  'ListMeta describes metadata that synthetic resources must have, including lists and various status objects. A resource may have only one of {ObjectMeta, ListMeta}.',
)

export type IoK8sApimachineryPkgApisMetaV1ListMeta =
  typeof IoK8sApimachineryPkgApisMetaV1ListMetaSchema.infer

export const IoK8sApiStorageV1CSIDriverListSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  items: type(IoK8sApiStorageV1CSIDriverSchema).array().describe('items is the list of CSIDriver'),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ListMetaSchema.describe(
    'Standard list metadata More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
  ),
}).describe('CSIDriverList is a collection of CSIDriver objects.')

export type IoK8sApiStorageV1CSIDriverList = typeof IoK8sApiStorageV1CSIDriverListSchema.infer

export const IoK8sApiStorageV1CSINodeDriverRegistrationSchema = type({
  name: type('string').describe(
    'name is the name of the CSI driver. This MUST be the same name returned by the CSI GetPluginInfo() call for that driver. This field is required.',
  ),
  nodeID: type('string').describe(
    "nodeID is the ID of the node from the driver's point of view, as returned by the driver's NodeGetInfo call. This field is required.",
  ),
}).describe(
  'CSINodeDriverRegistration holds the node ID of a CSI driver whose topology and volume attachment limit are reported by the CSI controller.',
)

export type IoK8sApiStorageV1CSINodeDriverRegistration =
  typeof IoK8sApiStorageV1CSINodeDriverRegistrationSchema.infer

export const IoK8sApiStorageV1VolumeNodeResourcesSchema = type({
  'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'count indicates the maximum number of unique volumes managed by the CSI driver that can be used on a node. A volume that is both attached and mounted on a node is considered to be used once, not twice. The same rule applies for a unique volume that is shared among multiple pods on the same node. If this field is not specified, then the supported number of volumes on this node is unbounded.',
  ),
}).describe('VolumeNodeResources is a set of resource limits for scheduling of volumes.')

export type IoK8sApiStorageV1VolumeNodeResources =
  typeof IoK8sApiStorageV1VolumeNodeResourcesSchema.infer

export const IoK8sApiStorageV1CSINodeDriverSchema = type({
  'allocatable?': IoK8sApiStorageV1VolumeNodeResourcesSchema.describe(
    'allocatable represents the volume resources of a node that are available for scheduling. This field is beta.',
  ),
  name: type('string').describe(
    'name represents the name of the CSI driver that this object refers to. This MUST be the same name returned by the CSI GetPluginName() call for that driver.',
  ),
  nodeID: type('string').describe(
    'nodeID of the node from the driver point of view. This field enables Kubernetes to communicate with storage systems that do not share the same nomenclature for nodes. For example, Kubernetes may refer to a given node as "node1", but the storage system may refer to the same node as "nodeA". When Kubernetes issues a command to the storage system to attach a volume to a specific node, it can use this field to refer to the node name using the ID that the storage system will understand, e.g. "nodeA" instead of "node1". This field is required.',
  ),
  'topologyKeys?': type('string[]').describe(
    'topologyKeys is the list of keys supported by the driver. When a driver is initialized on a cluster, it provides a set of topology keys that it understands (e.g. "company.com/zone", "company.com/region"). When a driver is initialized on a node, it provides the same topology keys along with values. Kubelet will expose these topology keys as labels on its own node object. For a driver in spec.driverRegistrations, external-attacher adds these labels instead. When Kubernetes does topology aware provisioning, it can use this list to determine which labels it should retrieve from the node object and pass back to the driver. It is possible for different nodes to use different topology keys. This can be empty if driver does not support topology.',
  ),
}).describe(
  'CSINodeDriver holds information about the specification of one CSI driver installed on a node',
)

export type IoK8sApiStorageV1CSINodeDriver = typeof IoK8sApiStorageV1CSINodeDriverSchema.infer

export const IoK8sApiStorageV1CSINodeSpecSchema = type({
  'driverRegistrations?': type(IoK8sApiStorageV1CSINodeDriverRegistrationSchema)
    .array()
    .describe(
      "driverRegistrations lists CSI drivers on this node whose topology and volume attachment limit are reported by the CSI controller instead of the node. kubelet adds an entry with the node ID returned by the driver's NodeGetInfo call, and external-attacher then adds the driver to drivers using ControllerGetNodeInfo. An entry's nodeID must match the nodeID of the drivers entry with the same name, if one exists. This is an alpha field and requires enabling the CSIControllerGetNodeInfo feature gate.",
    ),
  'drivers?': type(IoK8sApiStorageV1CSINodeDriverSchema)
    .array()
    .describe(
      'drivers is a list of information of all CSI Drivers existing on a node. If all drivers in the list are uninstalled, this can become empty. A driver in driverRegistrations may be missing from this list until external-attacher adds it.',
    ),
}).describe(
  'CSINodeSpec holds information about the specification of all CSI drivers installed on a node',
)

export type IoK8sApiStorageV1CSINodeSpec = typeof IoK8sApiStorageV1CSINodeSpecSchema.infer

export const IoK8sApiStorageV1StorageHealthConditionSchema = type({
  'accessMode?': type('string').describe(
    'accessMode is the access mode affected. Nil means all access modes are affected.',
  ),
  'lastTransitionTime?': IoK8sApimachineryPkgApisMetaV1TimeSchema.describe(
    'lastTransitionTime is when this condition first appeared at its current state. lastTransitionTime remains unchanged when only the message changes.',
  ),
  'message?': type('string').describe(
    'message is a human-readable description. Maximum permitted length of a message is 1024 bytes.',
  ),
  reason: type('string').describe(
    'reason is a brief CamelCase machine-parseable reason. Maximum permitted length of a reason is 256 bytes.',
  ),
  status: type('string').describe(
    'status is the health status category. Possible values are: - "StorageHealthUnknown": the driver reported an unknown health status, or a status Kubernetes does not recognize; the backend must not be considered healthy. - "StorageUnreachable": the storage backend is unreachable. - "StorageDegraded": the storage backend is functioning with reduced capability. - "StorageHealthy": the storage backend is healthy as seen from this node.\n\nAdditional values may be introduced as the CSI specification evolves. Writers that do not recognize a status may classify it as StorageHealthUnknown. Readers that do not recognize a status must use it only for health reporting and observability.',
  ),
  'volumeMode?': type('string').describe(
    'volumeMode is the volume mode affected. Nil means both are affected.',
  ),
}).describe(
  'StorageHealthCondition represents a health condition reported by a CSI driver for its storage backend on a node.',
)

export type IoK8sApiStorageV1StorageHealthCondition =
  typeof IoK8sApiStorageV1StorageHealthConditionSchema.infer

export const IoK8sApiStorageV1StorageHealthSchema = type({
  'healthConditions?': type(IoK8sApiStorageV1StorageHealthConditionSchema)
    .array()
    .describe(
      'healthConditions are the storage backend conditions reported by the CSI driver. At most 16 conditions may be reported. An empty list means the CSI driver either does not support storage health or has not reported it yet. If the driver supports storage health and its storage backend is healthy, the kubelet reports a StorageHealthy condition.',
    ),
  name: type('string').describe('name is the CSI driver name, matching CSINodeDriver.name.'),
}).describe('StorageHealth contains storage backend health reported by a CSI driver on a node.')

export type IoK8sApiStorageV1StorageHealth = typeof IoK8sApiStorageV1StorageHealthSchema.infer

export const IoK8sApiStorageV1CSINodeStatusSchema = type({
  'storageHealth?': type(IoK8sApiStorageV1StorageHealthSchema)
    .array()
    .describe(
      'storageHealth contains backend health reports for CSI drivers registered on the node. This is an alpha field and requires enabling the CSIVolumeHealth feature gate.',
    ),
}).describe('CSINodeStatus contains health and status information for storage on a node.')

export type IoK8sApiStorageV1CSINodeStatus = typeof IoK8sApiStorageV1CSINodeStatusSchema.infer

export const IoK8sApiStorageV1CSINodeSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    'metadata is the standard object metadata. metadata.name must be the Kubernetes node name.',
  ),
  'spec?': IoK8sApiStorageV1CSINodeSpecSchema.describe('spec is the specification of CSINode'),
  'status?': IoK8sApiStorageV1CSINodeStatusSchema.describe(
    "status contains health and status information for the node's storage.",
  ),
}).describe(
  "CSINode holds information about all CSI drivers installed on a node. CSI drivers do not need to create the CSINode object directly. As long as they use the node-driver-registrar sidecar container, the kubelet will automatically populate the CSINode object for the CSI driver as part of kubelet plugin registration. For a driver in spec.driverRegistrations, the kubelet only adds the registration, and external-attacher populates its spec.drivers entry. CSINode has the same name as a node. If the object is missing, it means either there are no CSI Drivers available on the node, or the Kubelet version is low enough that it doesn't create this object. CSINode has an OwnerReference that points to the corresponding node object.",
)

export type IoK8sApiStorageV1CSINode = typeof IoK8sApiStorageV1CSINodeSchema.infer

export const IoK8sApiStorageV1CSINodeListSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  items: type(IoK8sApiStorageV1CSINodeSchema).array().describe('items is the list of CSINode'),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ListMetaSchema.describe(
    'Standard list metadata More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
  ),
}).describe('CSINodeList is a collection of CSINode objects.')

export type IoK8sApiStorageV1CSINodeList = typeof IoK8sApiStorageV1CSINodeListSchema.infer

export const IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema = type({
  key: type('string').describe('key is the label key that the selector applies to.'),
  operator: type('string').describe(
    "operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists and DoesNotExist.",
  ),
  'values?': type('string[]').describe(
    'values is an array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty. This array is replaced during a strategic merge patch.',
  ),
}).describe(
  'A label selector requirement is a selector that contains values, a key, and an operator that relates the key and values.',
)

export type IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirement =
  typeof IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema.infer

export const IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema = type({
  'matchExpressions?': type(IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema)
    .array()
    .describe(
      'matchExpressions is a list of label selector requirements. The requirements are ANDed.',
    ),
  'matchLabels?': type({ '[string]': 'string' }).describe(
    'matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels map is equivalent to an element of matchExpressions, whose key field is "key", the operator is "In", and the values array contains only "value". The requirements are ANDed.',
  ),
}).describe(
  'A label selector is a label query over a set of resources. The result of matchLabels and matchExpressions are ANDed. An empty label selector matches all objects. A null label selector matches no objects.',
)

export type IoK8sApimachineryPkgApisMetaV1LabelSelector =
  typeof IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema.infer

export const IoK8sApiStorageV1CSIStorageCapacitySchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'capacity?': IoK8sApimachineryPkgApiResourceQuantitySchema.describe(
    'capacity is the value reported by the CSI driver in its GetCapacityResponse for a GetCapacityRequest with topology and parameters that match the previous fields.\n\nThe semantic is currently (CSI spec 1.2) defined as: The available capacity, in bytes, of the storage that can be used to provision volumes. If not set, that information is currently unavailable.',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'maximumVolumeSize?': IoK8sApimachineryPkgApiResourceQuantitySchema.describe(
    'maximumVolumeSize is the value reported by the CSI driver in its GetCapacityResponse for a GetCapacityRequest with topology and parameters that match the previous fields.\n\nThis is defined since CSI spec 1.4.0 as the largest size that may be used in a CreateVolumeRequest.capacity_range.required_bytes field to create a volume with the same parameters as those in GetCapacityRequest. The corresponding value in the Kubernetes API is ResourceRequirements.Requests in a volume claim.',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    'metadata is the standard object metadata. The name has no particular meaning. It must be a DNS subdomain (dots allowed, 253 characters). To ensure that there are no conflicts with other CSI drivers on the cluster, the recommendation is to use csisc-<uuid>, a generated name, or a reverse-domain name which ends with the unique CSI driver name.\n\nObjects are namespaced.\n\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
  ),
  'nodeTopology?': IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema.describe(
    'nodeTopology defines which nodes have access to the storage for which capacity was reported. If not set, the storage is not accessible from any node in the cluster. If empty, the storage is accessible from all nodes. This field is immutable.',
  ),
  storageClassName: type('string').describe(
    'storageClassName represents the name of the StorageClass that the reported capacity applies to. It must meet the same requirements as the name of a StorageClass object (non-empty, DNS subdomain). If that object no longer exists, the CSIStorageCapacity object is obsolete and should be removed by its creator. This field is immutable.',
  ),
}).describe(
  'CSIStorageCapacity stores the result of one CSI GetCapacity call. For a given StorageClass, this describes the available capacity in a particular topology segment.  This can be used when considering where to instantiate new PersistentVolumes.\n\nFor example this can express things like: - StorageClass "standard" has "1234 GiB" available in "topology.kubernetes.io/zone=us-east1" - StorageClass "localssd" has "10 GiB" available in "kubernetes.io/hostname=knode-abc123"\n\nThe following three cases all imply that no capacity is available for a certain combination: - no object exists with suitable topology and storage class name - such an object exists, but the capacity is unset - such an object exists, but the capacity is zero\n\nThe producer of these objects can decide which approach is more suitable.\n\nThey are consumed by the kube-scheduler when a CSI driver opts into capacity-aware scheduling with CSIDriverSpec.StorageCapacity. The scheduler compares the MaximumVolumeSize against the requested size of pending volumes to filter out unsuitable nodes. If MaximumVolumeSize is unset, it falls back to a comparison against the less precise Capacity. If that is also unset, the scheduler assumes that capacity is insufficient and tries some other node.',
)

export type IoK8sApiStorageV1CSIStorageCapacity =
  typeof IoK8sApiStorageV1CSIStorageCapacitySchema.infer

export const IoK8sApiStorageV1CSIStorageCapacityListSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  items: type(IoK8sApiStorageV1CSIStorageCapacitySchema)
    .array()
    .describe('items is the list of CSIStorageCapacity objects.'),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ListMetaSchema.describe(
    'Standard list metadata More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
  ),
}).describe('CSIStorageCapacityList is a collection of CSIStorageCapacity objects.')

export type IoK8sApiStorageV1CSIStorageCapacityList =
  typeof IoK8sApiStorageV1CSIStorageCapacityListSchema.infer

export const IoK8sApiStorageV1StorageClassSchema = type({
  'allowVolumeExpansion?': type('boolean').describe(
    'allowVolumeExpansion shows whether the storage class allow volume expand.',
  ),
  'allowedTopologies?': type(IoK8sApiCoreV1TopologySelectorTermSchema)
    .array()
    .describe(
      'allowedTopologies restrict the node topologies where volumes can be dynamically provisioned. Each volume plugin defines its own supported topology specifications. An empty TopologySelectorTerm list means there is no topology restriction. This field is only honored by servers that enable the VolumeScheduling feature.',
    ),
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    'metadata is the standard object metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
  ),
  'mountOptions?': type('string[]').describe(
    'mountOptions controls the mountOptions for dynamically provisioned PersistentVolumes of this storage class. e.g. ["ro", "soft"]. Not validated - mount of the PVs will simply fail if one is invalid.',
  ),
  'parameters?': type({ '[string]': 'string' }).describe(
    'parameters holds the parameters for the provisioner that should create volumes of this storage class.',
  ),
  provisioner: type('string').describe('provisioner indicates the type of the provisioner.'),
  'reclaimPolicy?': type('string').describe(
    'reclaimPolicy controls the reclaimPolicy for dynamically provisioned PersistentVolumes of this storage class. Defaults to Delete.',
  ),
  'volumeBindingMode?': type('string').describe(
    'volumeBindingMode indicates how PersistentVolumeClaims should be provisioned and bound.  When unset, VolumeBindingImmediate is used. This field is only honored by servers that enable the VolumeScheduling feature.',
  ),
}).describe(
  'StorageClass describes the parameters for a class of storage for which PersistentVolumes can be dynamically provisioned.\n\nStorageClasses are non-namespaced; the name of the storage class according to etcd is in ObjectMeta.Name.',
)

export type IoK8sApiStorageV1StorageClass = typeof IoK8sApiStorageV1StorageClassSchema.infer

export const IoK8sApiStorageV1StorageClassListSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  items: type(IoK8sApiStorageV1StorageClassSchema)
    .array()
    .describe('items is the list of StorageClasses'),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ListMetaSchema.describe(
    'Standard list metadata More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
  ),
}).describe('StorageClassList is a collection of storage classes.')

export type IoK8sApiStorageV1StorageClassList = typeof IoK8sApiStorageV1StorageClassListSchema.infer

export const IoK8sApiStorageV1VolumeAttachmentSourceSchema = type({
  'inlineVolumeSpec?': IoK8sApiCoreV1PersistentVolumeSpecSchema.describe(
    "inlineVolumeSpec contains all the information necessary to attach a persistent volume defined by a pod's inline VolumeSource. This field is populated only for the CSIMigration feature. It contains translated fields from a pod's inline VolumeSource to a PersistentVolumeSpec. This field is beta-level and is only honored by servers that enabled the CSIMigration feature.",
  ),
  'persistentVolumeName?': type('string').describe(
    'persistentVolumeName represents the name of the persistent volume to attach.',
  ),
}).describe(
  'VolumeAttachmentSource represents a volume that should be attached. Right now only PersistentVolumes can be attached via external attacher, in the future we may allow also inline volumes in pods. Exactly one member can be set.',
)

export type IoK8sApiStorageV1VolumeAttachmentSource =
  typeof IoK8sApiStorageV1VolumeAttachmentSourceSchema.infer

export const IoK8sApiStorageV1VolumeAttachmentSpecSchema = type({
  attacher: type('string').describe(
    'attacher indicates the name of the volume driver that MUST handle this request. This is the name returned by GetPluginName().',
  ),
  nodeName: type('string').describe(
    'nodeName represents the node that the volume should be attached to.',
  ),
  source: IoK8sApiStorageV1VolumeAttachmentSourceSchema.describe(
    'source represents the volume that should be attached.',
  ),
}).describe('VolumeAttachmentSpec is the specification of a VolumeAttachment request.')

export type IoK8sApiStorageV1VolumeAttachmentSpec =
  typeof IoK8sApiStorageV1VolumeAttachmentSpecSchema.infer

export const IoK8sApiStorageV1VolumeErrorSchema = type({
  'errorCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'errorCode is a numeric gRPC code representing the error encountered during Attach or Detach operations.\n\nThis field requires the MutableCSINodeAllocatableCount feature gate being enabled to be set.',
  ),
  'message?': type('string').describe(
    'message represents the error encountered during Attach or Detach operation. This string may be logged, so it should not contain sensitive information.',
  ),
  'time?': IoK8sApimachineryPkgApisMetaV1TimeSchema.describe(
    'time represents the time the error was encountered.',
  ),
}).describe('VolumeError captures an error encountered during a volume operation.')

export type IoK8sApiStorageV1VolumeError = typeof IoK8sApiStorageV1VolumeErrorSchema.infer

export const IoK8sApiStorageV1VolumeAttachmentStatusSchema = type({
  'attachError?': IoK8sApiStorageV1VolumeErrorSchema.describe(
    'attachError represents the last error encountered during attach operation, if any. This field must only be set by the entity completing the attach operation, i.e. the external-attacher.',
  ),
  'attached?': type('boolean').describe(
    'attached indicates the volume is successfully attached. This field must only be set by the entity completing the attach operation, i.e. the external-attacher.',
  ),
  'attachmentMetadata?': type({ '[string]': 'string' }).describe(
    'attachmentMetadata is populated with any information returned by the attach operation, upon successful attach, that must be passed into subsequent WaitForAttach or Mount calls. This field must only be set by the entity completing the attach operation, i.e. the external-attacher.',
  ),
  'detachError?': IoK8sApiStorageV1VolumeErrorSchema.describe(
    'detachError represents the last error encountered during detach operation, if any. This field must only be set by the entity completing the detach operation, i.e. the external-attacher.',
  ),
}).describe('VolumeAttachmentStatus is the status of a VolumeAttachment request.')

export type IoK8sApiStorageV1VolumeAttachmentStatus =
  typeof IoK8sApiStorageV1VolumeAttachmentStatusSchema.infer

export const IoK8sApiStorageV1VolumeAttachmentSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    'metadata is the standard object metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
  ),
  spec: IoK8sApiStorageV1VolumeAttachmentSpecSchema.describe(
    'spec represents specification of the desired attach/detach volume behavior. Populated by the Kubernetes system.',
  ),
  'status?': IoK8sApiStorageV1VolumeAttachmentStatusSchema.describe(
    'status represents status of the VolumeAttachment request. Populated by the entity completing the attach or detach operation, i.e. the external-attacher.',
  ),
}).describe(
  'VolumeAttachment captures the intent to attach or detach the specified volume to/from the specified node.\n\nVolumeAttachment objects are non-namespaced.',
)

export type IoK8sApiStorageV1VolumeAttachment = typeof IoK8sApiStorageV1VolumeAttachmentSchema.infer

export const IoK8sApiStorageV1VolumeAttachmentListSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  items: type(IoK8sApiStorageV1VolumeAttachmentSchema)
    .array()
    .describe('items is the list of VolumeAttachments'),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ListMetaSchema.describe(
    'Standard list metadata More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
  ),
}).describe('VolumeAttachmentList is a collection of VolumeAttachment objects.')

export type IoK8sApiStorageV1VolumeAttachmentList =
  typeof IoK8sApiStorageV1VolumeAttachmentListSchema.infer

export const IoK8sApiStorageV1VolumeAttributesClassSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  driverName: type('string').describe(
    'driverName is the name of the CSI driver This field is immutable.',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    'metadata is the standard object metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
  ),
  parameters: type({ '[string]': 'string' }).describe(
    'parameters hold volume attributes defined by the CSI driver. These values are opaque to the Kubernetes and are passed directly to the CSI driver. The underlying storage provider supports changing these attributes on an existing volume, however the parameters field itself is immutable. To invoke a volume update, a new VolumeAttributesClass should be created with new parameters, and the PersistentVolumeClaim should be updated to reference the new VolumeAttributesClass.\n\nThis field is required and must contain at least one key/value pair. The keys cannot be empty, and the maximum number of parameters is 512, with a cumulative max size of 256K. If the CSI driver rejects invalid parameters, the target PersistentVolumeClaim will be set to an "Infeasible" state in the modifyVolumeStatus field.',
  ),
}).describe(
  'VolumeAttributesClass represents a specification of mutable volume attributes defined by the CSI driver. The class can be specified during dynamic provisioning of PersistentVolumeClaims, and changed in the PersistentVolumeClaim spec after provisioning.',
)

export type IoK8sApiStorageV1VolumeAttributesClass =
  typeof IoK8sApiStorageV1VolumeAttributesClassSchema.infer

export const IoK8sApiStorageV1VolumeAttributesClassListSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  items: type(IoK8sApiStorageV1VolumeAttributesClassSchema)
    .array()
    .describe('items is the list of VolumeAttributesClass objects.'),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ListMetaSchema.describe(
    'Standard list metadata More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
  ),
}).describe('VolumeAttributesClassList is a collection of VolumeAttributesClass objects.')

export type IoK8sApiStorageV1VolumeAttributesClassList =
  typeof IoK8sApiStorageV1VolumeAttributesClassListSchema.infer

export const IoK8sApimachineryPkgApisMetaV1APIResourceSchema = type({
  'categories?': type('string[]').describe(
    "categories is a list of the grouped resources this resource belongs to (e.g. 'all')",
  ),
  'group?': type('string').describe(
    'group is the preferred group of the resource.  Empty implies the group of the containing resource list. For subresources, this may have a different value, for example: Scale".',
  ),
  kind: type('string').describe(
    "kind is the kind for the resource (e.g. 'Foo' is the kind for a resource 'foo')",
  ),
  name: type('string').describe('name is the plural name of the resource.'),
  namespaced: type('boolean').describe('namespaced indicates if a resource is namespaced or not.'),
  'shortNames?': type('string[]').describe(
    'shortNames is a list of suggested short names of the resource.',
  ),
  singularName: type('string').describe(
    'singularName is the singular name of the resource.  This allows clients to handle plural and singular opaquely. The singularName is more correct for reporting status on a single item and both singular and plural are allowed from the kubectl CLI interface.',
  ),
  'storageVersionHash?': type('string').describe(
    'The hash value of the storage version, the version this resource is converted to when written to the data store. Value must be treated as opaque by clients. Only equality comparison on the value is valid. This is an alpha feature and may change or be removed in the future. The field is populated by the apiserver only if the StorageVersionHash feature gate is enabled. This field will remain optional even if it graduates.',
  ),
  verbs: type('string[]').describe(
    'verbs is a list of supported kube verbs (this includes get, list, watch, create, update, patch, delete, deletecollection, and proxy)',
  ),
  'version?': type('string').describe(
    'version is the preferred version of the resource.  Empty implies the version of the containing resource list For subresources, this may have a different value, for example: v1 (while inside a v1beta1 version of the core resource\'s group)".',
  ),
}).describe('APIResource specifies the name of a resource and whether it is namespaced.')

export type IoK8sApimachineryPkgApisMetaV1APIResource =
  typeof IoK8sApimachineryPkgApisMetaV1APIResourceSchema.infer

export const IoK8sApimachineryPkgApisMetaV1APIResourceListSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  groupVersion: type('string').describe(
    'groupVersion is the group and version this APIResourceList is for.',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  resources: type(IoK8sApimachineryPkgApisMetaV1APIResourceSchema)
    .array()
    .describe('resources contains the name of the resources and if they are namespaced.'),
}).describe(
  'APIResourceList is a list of APIResource, it is used to expose the name of the resources supported in a specific group and version, and if the resource is namespaced.',
)

export type IoK8sApimachineryPkgApisMetaV1APIResourceList =
  typeof IoK8sApimachineryPkgApisMetaV1APIResourceListSchema.infer

export const IoK8sApimachineryPkgApisMetaV1PreconditionsSchema = type({
  'resourceVersion?': type('string').describe('Specifies the target ResourceVersion'),
  'uid?': type('string').describe('Specifies the target UID.'),
}).describe(
  'Preconditions must be fulfilled before an operation (update, delete, etc.) is carried out.',
)

export type IoK8sApimachineryPkgApisMetaV1Preconditions =
  typeof IoK8sApimachineryPkgApisMetaV1PreconditionsSchema.infer

export const IoK8sApimachineryPkgApisMetaV1DeleteOptionsSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'dryRun?': type('string[]').describe(
    'When present, indicates that modifications should not be persisted. An invalid or unrecognized dryRun directive will result in an error response and no further processing of the request. Valid values are: - All: all dry run stages will be processed',
  ),
  'gracePeriodSeconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The duration in seconds before the object should be deleted. Value must be non-negative integer. The value zero indicates delete immediately. If this value is nil, the default grace period for the specified type will be used. Defaults to a per object value if not specified. zero means delete immediately.',
    ),
  'ignoreStoreReadErrorWithClusterBreakingPotential?': type('boolean').describe(
    'if set to true, it will trigger an unsafe deletion of the resource in case the normal deletion flow fails with a corrupt object error. A resource is considered corrupt if it can not be retrieved from the underlying storage successfully because of a) its data can not be transformed e.g. decryption failure, or b) it fails to decode into an object. NOTE: unsafe deletion ignores finalizer constraints, skips precondition checks, and removes the object from the storage. WARNING: This may potentially break the cluster if the workload associated with the resource being unsafe-deleted relies on normal deletion flow. Use only if you REALLY know what you are doing. The default value is false, and the user must opt in to enable it',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'orphanDependents?': type('boolean').describe(
    'Deprecated: please use the PropagationPolicy, this field will be deprecated in 1.7. Should the dependent objects be orphaned. If true/false, the "orphan" finalizer will be added to/removed from the object\'s finalizers list. Either this field or PropagationPolicy may be set, but not both.',
  ),
  'preconditions?': IoK8sApimachineryPkgApisMetaV1PreconditionsSchema.describe(
    'Must be fulfilled before a deletion is carried out. If not possible, a 409 Conflict status will be returned.',
  ),
  'propagationPolicy?': type('string').describe(
    "Whether and how garbage collection will be performed. Either this field or OrphanDependents may be set, but not both. The default policy is decided by the existing finalizer set in the metadata.finalizers and the resource-specific default policy. Acceptable values are: 'Orphan' - orphan the dependents; 'Background' - allow the garbage collector to delete the dependents in the background; 'Foreground' - a cascading policy that deletes all dependents in the foreground.",
  ),
}).describe('DeleteOptions may be provided when deleting an API object.')

export type IoK8sApimachineryPkgApisMetaV1DeleteOptions =
  typeof IoK8sApimachineryPkgApisMetaV1DeleteOptionsSchema.infer

export const IoK8sApimachineryPkgApisMetaV1PatchSchema = type({}).describe(
  'Patch is provided to give a concrete name and type to the Kubernetes PATCH request body.',
)

export type IoK8sApimachineryPkgApisMetaV1Patch =
  typeof IoK8sApimachineryPkgApisMetaV1PatchSchema.infer

export const IoK8sApimachineryPkgApisMetaV1StatusCauseSchema = type({
  'field?': type('string').describe(
    'The field of the resource that has caused this error, as named by its JSON serialization. May include dot and postfix notation for nested attributes. Arrays are zero-indexed.  Fields may appear more than once in an array of causes due to fields having multiple errors. Optional.\n\nExamples:\n  "name" - the field "name" on the current resource\n  "items[0].name" - the field "name" on the first array entry in "items"',
  ),
  'message?': type('string').describe(
    'A human-readable description of the cause of the error.  This field may be presented as-is to a reader.',
  ),
  'reason?': type('string').describe(
    'A machine-readable description of the cause of the error. If this value is empty there is no information available.',
  ),
}).describe(
  'StatusCause provides more information about an api.Status failure, including cases when multiple errors are encountered.',
)

export type IoK8sApimachineryPkgApisMetaV1StatusCause =
  typeof IoK8sApimachineryPkgApisMetaV1StatusCauseSchema.infer

export const IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema = type({
  'causes?': type(IoK8sApimachineryPkgApisMetaV1StatusCauseSchema)
    .array()
    .describe(
      'The Causes array includes more details associated with the StatusReason failure. Not all StatusReasons may provide detailed causes.',
    ),
  'group?': type('string').describe(
    'The group attribute of the resource associated with the status StatusReason.',
  ),
  'kind?': type('string').describe(
    'The kind attribute of the resource associated with the status StatusReason. On some operations may differ from the requested resource Kind. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'name?': type('string').describe(
    'The name attribute of the resource associated with the status StatusReason (when there is a single name which can be described).',
  ),
  'retryAfterSeconds?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'If specified, the time in seconds before the operation should be retried. Some errors may indicate the client must take an alternate action - for those errors this field may indicate how long to wait before taking the alternate action.',
  ),
  'uid?': type('string').describe(
    'UID of the resource. (when there is a single resource which can be described). More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
  ),
}).describe(
  'StatusDetails is a set of additional properties that MAY be set by the server to provide additional information about a response. The Reason field of a Status object defines what attributes will be set. Clients must ignore fields that do not match the defined type of each attribute, and should assume that any attribute may be empty, invalid, or under defined.',
)

export type IoK8sApimachineryPkgApisMetaV1StatusDetails =
  typeof IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema.infer

export const IoK8sApimachineryPkgApisMetaV1StatusSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Suggested HTTP return code for this status, 0 if not set.',
  ),
  'details?': IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema.describe(
    'Extended data associated with the reason.  Each reason may define its own extended details. This field is optional and the data returned is not guaranteed to conform to any schema except that defined by the reason type.',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'message?': type('string').describe(
    'A human-readable description of the status of this operation.',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ListMetaSchema.describe(
    'Standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'reason?': type('string').describe(
    'A machine-readable description of why this operation is in the "Failure" status. If this value is empty there is no information available. A Reason clarifies an HTTP status code but does not override it.',
  ),
  'status?': type('string').describe(
    'Status of the operation. One of: "Success" or "Failure". More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
  ),
}).describe("Status is a return value for calls that don't return other objects.")

export type IoK8sApimachineryPkgApisMetaV1Status =
  typeof IoK8sApimachineryPkgApisMetaV1StatusSchema.infer

export const IoK8sApimachineryPkgRuntimeRawExtensionSchema = type({}).describe(
  'RawExtension is used to hold extensions in external versions.\n\nTo use this, make a field which has RawExtension as its type in your external, versioned struct, and Object in your internal struct. You also need to register your various plugin types.\n\n// Internal package:\n\n\ttype MyAPIObject struct {\n\t\truntime.TypeMeta `json:""`\n\t\tMyPlugin runtime.Object `json:"myPlugin"`\n\t}\n\n\ttype PluginA struct {\n\t\tAOption string `json:"aOption"`\n\t}\n\n// External package:\n\n\ttype MyAPIObject struct {\n\t\truntime.TypeMeta `json:""`\n\t\tMyPlugin runtime.RawExtension `json:"myPlugin"`\n\t}\n\n\ttype PluginA struct {\n\t\tAOption string `json:"aOption"`\n\t}\n\n// On the wire, the JSON will look something like this:\n\n\t{\n\t\t"kind":"MyAPIObject",\n\t\t"apiVersion":"v1",\n\t\t"myPlugin": {\n\t\t\t"kind":"PluginA",\n\t\t\t"aOption":"foo",\n\t\t},\n\t}\n\nSo what happens? Decode first uses json or yaml to unmarshal the serialized data into your external MyAPIObject. That causes the raw JSON to be stored, but not unpacked. The next step is to copy (using pkg/conversion) into the internal struct. The runtime package\'s DefaultScheme has conversion functions installed which will unpack the JSON stored in RawExtension, turning it into the correct object type, and storing it in the Object. (TODO: In the case where the object is of an unknown type, a runtime.Unknown object will be created and stored.)',
)

export type IoK8sApimachineryPkgRuntimeRawExtension =
  typeof IoK8sApimachineryPkgRuntimeRawExtensionSchema.infer

export const IoK8sApimachineryPkgApisMetaV1WatchEventSchema = type({
  object: IoK8sApimachineryPkgRuntimeRawExtensionSchema.describe(
    'Object is:\n * If Type is Added or Modified: the new state of the object.\n * If Type is Deleted: the state of the object immediately before deletion.\n * If Type is Error: *Status is recommended; other types may make sense\n   depending on context.',
  ),
  type: 'string',
}).describe('Event represents a single event to a watched resource.')

export type IoK8sApimachineryPkgApisMetaV1WatchEvent =
  typeof IoK8sApimachineryPkgApisMetaV1WatchEventSchema.infer

export const BearerTokenSecurityScheme = {
  description: 'Bearer Token authentication',
  in: 'header',
  name: 'authorization',
  type: 'apiKey',
}

export const getApisStorageK8sIoV1IndexHandler = defineHandler({
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1APIResourceListSchema['~standard'] },
})

export const getApisStorageK8sIoV1CsidriversHandler = defineHandler({
  query: {
    '~standard': type({
      'pretty?': 'string',
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiStorageV1CSIDriverListSchema['~standard'] },
})

export const postApisStorageK8sIoV1CsidriversHandler = defineHandler({
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiStorageV1CSIDriverSchema['~standard'] },
})

export const deleteApisStorageK8sIoV1CsidriversHandler = defineHandler({
  query: {
    '~standard': type({
      'pretty?': 'string',
      'continue?': 'string',
      'dryRun?': 'string',
      'fieldSelector?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1StatusSchema['~standard'] },
})

export const getApisStorageK8sIoV1CsidriversNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiStorageV1CSIDriverSchema['~standard'] },
})

export const putApisStorageK8sIoV1CsidriversNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiStorageV1CSIDriverSchema['~standard'] },
})

export const deleteApisStorageK8sIoV1CsidriversNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiStorageV1CSIDriverSchema['~standard'] },
})

export const patchApisStorageK8sIoV1CsidriversNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiStorageV1CSIDriverSchema['~standard'] },
})

export const getApisStorageK8sIoV1CsinodesHandler = defineHandler({
  query: {
    '~standard': type({
      'pretty?': 'string',
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiStorageV1CSINodeListSchema['~standard'] },
})

export const postApisStorageK8sIoV1CsinodesHandler = defineHandler({
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiStorageV1CSINodeSchema['~standard'] },
})

export const deleteApisStorageK8sIoV1CsinodesHandler = defineHandler({
  query: {
    '~standard': type({
      'pretty?': 'string',
      'continue?': 'string',
      'dryRun?': 'string',
      'fieldSelector?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1StatusSchema['~standard'] },
})

export const getApisStorageK8sIoV1CsinodesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiStorageV1CSINodeSchema['~standard'] },
})

export const putApisStorageK8sIoV1CsinodesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiStorageV1CSINodeSchema['~standard'] },
})

export const deleteApisStorageK8sIoV1CsinodesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiStorageV1CSINodeSchema['~standard'] },
})

export const patchApisStorageK8sIoV1CsinodesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiStorageV1CSINodeSchema['~standard'] },
})

export const getApisStorageK8sIoV1CsinodesNameStatusHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiStorageV1CSINodeSchema['~standard'] },
})

export const putApisStorageK8sIoV1CsinodesNameStatusHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiStorageV1CSINodeSchema['~standard'] },
})

export const patchApisStorageK8sIoV1CsinodesNameStatusHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiStorageV1CSINodeSchema['~standard'] },
})

export const getApisStorageK8sIoV1CsistoragecapacitiesHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiStorageV1CSIStorageCapacityListSchema['~standard'] },
})

export const getApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiStorageV1CSIStorageCapacityListSchema['~standard'] },
})

export const postApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiStorageV1CSIStorageCapacitySchema['~standard'] },
})

export const deleteApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesHandler = defineHandler(
  {
    param: { '~standard': type({ namespace: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'pretty?': 'string',
        'continue?': 'string',
        'dryRun?': 'string',
        'fieldSelector?': 'string',
        'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'labelSelector?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'propagationPolicy?': 'string',
        'resourceVersion?': 'string',
        'resourceVersionMatch?': 'string',
        'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'shardSelector?': 'string',
        'timeoutSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    response: { '~standard': IoK8sApimachineryPkgApisMetaV1StatusSchema['~standard'] },
  },
)

export const getApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameHandler =
  defineHandler({
    param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
    query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
    response: { '~standard': IoK8sApiStorageV1CSIStorageCapacitySchema['~standard'] },
  })

export const putApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameHandler =
  defineHandler({
    param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
      })['~standard'],
    },
    response: { '~standard': IoK8sApiStorageV1CSIStorageCapacitySchema['~standard'] },
  })

export const deleteApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameHandler =
  defineHandler({
    param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'pretty?': 'string',
        'dryRun?': 'string',
        'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'propagationPolicy?': 'string',
      })['~standard'],
    },
    response: { '~standard': IoK8sApimachineryPkgApisMetaV1StatusSchema['~standard'] },
  })

export const patchApisStorageK8sIoV1NamespacesNamespaceCsistoragecapacitiesNameHandler =
  defineHandler({
    param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
    response: { '~standard': IoK8sApiStorageV1CSIStorageCapacitySchema['~standard'] },
  })

export const getApisStorageK8sIoV1StorageclassesHandler = defineHandler({
  query: {
    '~standard': type({
      'pretty?': 'string',
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiStorageV1StorageClassListSchema['~standard'] },
})

export const postApisStorageK8sIoV1StorageclassesHandler = defineHandler({
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiStorageV1StorageClassSchema['~standard'] },
})

export const deleteApisStorageK8sIoV1StorageclassesHandler = defineHandler({
  query: {
    '~standard': type({
      'pretty?': 'string',
      'continue?': 'string',
      'dryRun?': 'string',
      'fieldSelector?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1StatusSchema['~standard'] },
})

export const getApisStorageK8sIoV1StorageclassesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiStorageV1StorageClassSchema['~standard'] },
})

export const putApisStorageK8sIoV1StorageclassesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiStorageV1StorageClassSchema['~standard'] },
})

export const deleteApisStorageK8sIoV1StorageclassesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiStorageV1StorageClassSchema['~standard'] },
})

export const patchApisStorageK8sIoV1StorageclassesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiStorageV1StorageClassSchema['~standard'] },
})

export const getApisStorageK8sIoV1VolumeattachmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'pretty?': 'string',
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiStorageV1VolumeAttachmentListSchema['~standard'] },
})

export const postApisStorageK8sIoV1VolumeattachmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiStorageV1VolumeAttachmentSchema['~standard'] },
})

export const deleteApisStorageK8sIoV1VolumeattachmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'pretty?': 'string',
      'continue?': 'string',
      'dryRun?': 'string',
      'fieldSelector?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1StatusSchema['~standard'] },
})

export const getApisStorageK8sIoV1VolumeattachmentsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiStorageV1VolumeAttachmentSchema['~standard'] },
})

export const putApisStorageK8sIoV1VolumeattachmentsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiStorageV1VolumeAttachmentSchema['~standard'] },
})

export const deleteApisStorageK8sIoV1VolumeattachmentsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiStorageV1VolumeAttachmentSchema['~standard'] },
})

export const patchApisStorageK8sIoV1VolumeattachmentsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiStorageV1VolumeAttachmentSchema['~standard'] },
})

export const getApisStorageK8sIoV1VolumeattachmentsNameStatusHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiStorageV1VolumeAttachmentSchema['~standard'] },
})

export const putApisStorageK8sIoV1VolumeattachmentsNameStatusHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiStorageV1VolumeAttachmentSchema['~standard'] },
})

export const patchApisStorageK8sIoV1VolumeattachmentsNameStatusHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiStorageV1VolumeAttachmentSchema['~standard'] },
})

export const getApisStorageK8sIoV1VolumeattributesclassesHandler = defineHandler({
  query: {
    '~standard': type({
      'pretty?': 'string',
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiStorageV1VolumeAttributesClassListSchema['~standard'] },
})

export const postApisStorageK8sIoV1VolumeattributesclassesHandler = defineHandler({
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiStorageV1VolumeAttributesClassSchema['~standard'] },
})

export const deleteApisStorageK8sIoV1VolumeattributesclassesHandler = defineHandler({
  query: {
    '~standard': type({
      'pretty?': 'string',
      'continue?': 'string',
      'dryRun?': 'string',
      'fieldSelector?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1StatusSchema['~standard'] },
})

export const getApisStorageK8sIoV1VolumeattributesclassesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiStorageV1VolumeAttributesClassSchema['~standard'] },
})

export const putApisStorageK8sIoV1VolumeattributesclassesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiStorageV1VolumeAttributesClassSchema['~standard'] },
})

export const deleteApisStorageK8sIoV1VolumeattributesclassesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiStorageV1VolumeAttributesClassSchema['~standard'] },
})

export const patchApisStorageK8sIoV1VolumeattributesclassesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiStorageV1VolumeAttributesClassSchema['~standard'] },
})

export const getApisStorageK8sIoV1WatchCsidriversHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApisStorageK8sIoV1WatchCsidriversNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApisStorageK8sIoV1WatchCsinodesHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApisStorageK8sIoV1WatchCsinodesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApisStorageK8sIoV1WatchCsistoragecapacitiesHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApisStorageK8sIoV1WatchNamespacesNamespaceCsistoragecapacitiesHandler =
  defineHandler({
    param: { '~standard': type({ namespace: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'allowWatchBookmarks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'continue?': 'string',
        'fieldSelector?': 'string',
        'labelSelector?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pretty?': 'string',
        'resourceVersion?': 'string',
        'resourceVersionMatch?': 'string',
        'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'shardSelector?': 'string',
        'timeoutSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
  })

export const getApisStorageK8sIoV1WatchNamespacesNamespaceCsistoragecapacitiesNameHandler =
  defineHandler({
    param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'allowWatchBookmarks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'continue?': 'string',
        'fieldSelector?': 'string',
        'labelSelector?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pretty?': 'string',
        'resourceVersion?': 'string',
        'resourceVersionMatch?': 'string',
        'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'shardSelector?': 'string',
        'timeoutSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
  })

export const getApisStorageK8sIoV1WatchStorageclassesHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApisStorageK8sIoV1WatchStorageclassesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApisStorageK8sIoV1WatchVolumeattachmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApisStorageK8sIoV1WatchVolumeattachmentsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApisStorageK8sIoV1WatchVolumeattributesclassesHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApisStorageK8sIoV1WatchVolumeattributesclassesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})
