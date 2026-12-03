import { Type, type Static } from 'typebox'

export const IoK8sApiCoreV1AWSElasticBlockStoreVolumeSourceSchema = Type.Object(
  {
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is the filesystem type of the volume that you want to mount. Tip: Ensure that the filesystem type is supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore',
      }),
    ),
    partition: Type.Optional(
      Type.Integer({
        description:
          'partition is the partition in the volume that you want to mount. If omitted, the default is to mount by volume name. Examples: For volume /dev/sda1, you specify the partition as "1". Similarly, the volume partition for /dev/sda is "0" (or you can leave the property empty).',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly value true will force the readOnly setting in VolumeMounts. More info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore',
      }),
    ),
    volumeID: Type.Optional(
      Type.String({
        description:
          'volumeID is unique ID of the persistent disk resource in AWS (Amazon EBS volume). More info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.AWSElasticBlockStoreVolumeSource',
    description:
      'Represents a Persistent Disk resource in AWS.\n\nAn AWS EBS disk must exist before mounting to a container. The disk must also be in the same AWS zone as the kubelet. An AWS EBS disk can only be mounted as read/write once. AWS EBS volumes support ownership management and SELinux relabeling.',
  },
)

export type IoK8sApiCoreV1AWSElasticBlockStoreVolumeSource = Static<
  typeof IoK8sApiCoreV1AWSElasticBlockStoreVolumeSourceSchema
>

export const IoK8sApiCoreV1AzureDiskVolumeSourceSchema = Type.Object(
  {
    cachingMode: Type.Optional(
      Type.String({
        description: 'cachingMode is the Host Caching mode: None, Read Only, Read Write.',
        default: 'ReadWrite',
      }),
    ),
    diskName: Type.Optional(
      Type.String({
        description: 'diskName is the Name of the data disk in the blob storage',
        default: '',
      }),
    ),
    diskURI: Type.Optional(
      Type.String({
        description: 'diskURI is the URI of data disk in the blob storage',
        default: '',
      }),
    ),
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is Filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
        default: 'ext4',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'kind expected values are Shared: multiple blob disks per storage account  Dedicated: single blob disk per storage account  Managed: azure managed data disk (only in managed availability set). defaults to shared',
        default: 'Shared',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly Defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
        default: false,
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.AzureDiskVolumeSource',
    description:
      'AzureDisk represents an Azure Data Disk mount on the host and bind mount to the pod.',
  },
)

export type IoK8sApiCoreV1AzureDiskVolumeSource = Static<
  typeof IoK8sApiCoreV1AzureDiskVolumeSourceSchema
>

export const IoK8sApiCoreV1AzureFilePersistentVolumeSourceSchema = Type.Object(
  {
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
      }),
    ),
    secretName: Type.Optional(
      Type.String({
        description:
          'secretName is the name of secret that contains Azure Storage Account Name and Key',
        default: '',
      }),
    ),
    secretNamespace: Type.Optional(
      Type.String({
        description:
          'secretNamespace is the namespace of the secret that contains Azure Storage Account Name and Key default is the same as the Pod',
      }),
    ),
    shareName: Type.Optional(
      Type.String({ description: 'shareName is the azure Share Name', default: '' }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.AzureFilePersistentVolumeSource',
    description:
      'AzureFile represents an Azure File Service mount on the host and bind mount to the pod.',
  },
)

export type IoK8sApiCoreV1AzureFilePersistentVolumeSource = Static<
  typeof IoK8sApiCoreV1AzureFilePersistentVolumeSourceSchema
>

export const IoK8sApiCoreV1SecretReferenceSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'name is unique within a namespace to reference a secret resource.',
      }),
    ),
    namespace: Type.Optional(
      Type.String({
        description: 'namespace defines the space within which the secret name must be unique.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.SecretReference',
    description:
      'SecretReference represents a Secret Reference. It has enough information to retrieve secret in any namespace',
  },
)

export type IoK8sApiCoreV1SecretReference = Static<typeof IoK8sApiCoreV1SecretReferenceSchema>

export const IoK8sApiCoreV1CSIPersistentVolumeSourceSchema = Type.Object(
  {
    controllerExpandSecretRef: Type.Optional(IoK8sApiCoreV1SecretReferenceSchema),
    controllerPublishSecretRef: Type.Optional(IoK8sApiCoreV1SecretReferenceSchema),
    driver: Type.Optional(
      Type.String({
        description: 'driver is the name of the driver to use for this volume. Required.',
        default: '',
      }),
    ),
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs".',
      }),
    ),
    nodeExpandSecretRef: Type.Optional(IoK8sApiCoreV1SecretReferenceSchema),
    nodePublishSecretRef: Type.Optional(IoK8sApiCoreV1SecretReferenceSchema),
    nodeStageSecretRef: Type.Optional(IoK8sApiCoreV1SecretReferenceSchema),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly value to pass to ControllerPublishVolumeRequest. Defaults to false (read/write).',
      }),
    ),
    volumeAttributes: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'volumeAttributes of the volume to publish.',
      }),
    ),
    volumeHandle: Type.Optional(
      Type.String({
        description:
          'volumeHandle is the unique volume name returned by the CSI volume plugin’s CreateVolume to refer to the volume on all subsequent calls. Required.',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.CSIPersistentVolumeSource',
    description: 'Represents storage that is managed by an external CSI volume driver',
  },
)

export type IoK8sApiCoreV1CSIPersistentVolumeSource = Static<
  typeof IoK8sApiCoreV1CSIPersistentVolumeSourceSchema
>

export const IoK8sApiCoreV1CephFSPersistentVolumeSourceSchema = Type.Object(
  {
    monitors: Type.Array(Type.String(), {
      description:
        'monitors is Required: Monitors is a collection of Ceph monitors More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
    }),
    path: Type.Optional(
      Type.String({
        description:
          'path is Optional: Used as the mounted root, rather than the full Ceph tree, default is /',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly is Optional: Defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts. More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
      }),
    ),
    secretFile: Type.Optional(
      Type.String({
        description:
          'secretFile is Optional: SecretFile is the path to key ring for User, default is /etc/ceph/user.secret More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
      }),
    ),
    secretRef: Type.Optional(IoK8sApiCoreV1SecretReferenceSchema),
    user: Type.Optional(
      Type.String({
        description:
          'user is Optional: User is the rados user name, default is admin More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.CephFSPersistentVolumeSource',
    description:
      'Represents a Ceph Filesystem mount that lasts the lifetime of a pod Cephfs volumes do not support ownership management or SELinux relabeling.',
  },
)

export type IoK8sApiCoreV1CephFSPersistentVolumeSource = Static<
  typeof IoK8sApiCoreV1CephFSPersistentVolumeSourceSchema
>

export const IoK8sApiCoreV1CinderPersistentVolumeSourceSchema = Type.Object(
  {
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType Filesystem type to mount. Must be a filesystem type supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://examples.k8s.io/mysql-cinder-pd/README.md',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly is Optional: Defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts. More info: https://examples.k8s.io/mysql-cinder-pd/README.md',
      }),
    ),
    secretRef: Type.Optional(IoK8sApiCoreV1SecretReferenceSchema),
    volumeID: Type.Optional(
      Type.String({
        description:
          'volumeID used to identify the volume in cinder. More info: https://examples.k8s.io/mysql-cinder-pd/README.md',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.CinderPersistentVolumeSource',
    description:
      'Represents a cinder volume resource in Openstack. A Cinder volume must exist before mounting to a container. The volume must also be in the same region as the kubelet. Cinder volumes support ownership management and SELinux relabeling.',
  },
)

export type IoK8sApiCoreV1CinderPersistentVolumeSource = Static<
  typeof IoK8sApiCoreV1CinderPersistentVolumeSourceSchema
>

export const IoK8sApiCoreV1FCVolumeSourceSchema = Type.Object(
  {
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
      }),
    ),
    lun: Type.Optional(Type.Integer({ description: 'lun is Optional: FC target lun number' })),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly is Optional: Defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
      }),
    ),
    targetWWNs: Type.Optional(
      Type.Array(Type.String(), {
        description: 'targetWWNs is Optional: FC target worldwide names (WWNs)',
      }),
    ),
    wwids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'wwids Optional: FC volume world wide identifiers (wwids) Either wwids or combination of targetWWNs and lun must be set, but not both simultaneously.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.FCVolumeSource',
    description:
      'Represents a Fibre Channel volume. Fibre Channel volumes can only be mounted as read/write once. Fibre Channel volumes support ownership management and SELinux relabeling.',
  },
)

export type IoK8sApiCoreV1FCVolumeSource = Static<typeof IoK8sApiCoreV1FCVolumeSourceSchema>

export const IoK8sApiCoreV1FlexPersistentVolumeSourceSchema = Type.Object(
  {
    driver: Type.Optional(
      Type.String({
        description: 'driver is the name of the driver to use for this volume.',
        default: '',
      }),
    ),
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is the Filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". The default filesystem depends on FlexVolume script.',
      }),
    ),
    options: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'options is Optional: this field holds extra command options if any.',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly is Optional: defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
      }),
    ),
    secretRef: Type.Optional(IoK8sApiCoreV1SecretReferenceSchema),
  },
  {
    ref: 'io.k8s.api.core.v1.FlexPersistentVolumeSource',
    description:
      'FlexPersistentVolumeSource represents a generic persistent volume resource that is provisioned/attached using an exec based plugin.',
  },
)

export type IoK8sApiCoreV1FlexPersistentVolumeSource = Static<
  typeof IoK8sApiCoreV1FlexPersistentVolumeSourceSchema
>

export const IoK8sApiCoreV1FlockerVolumeSourceSchema = Type.Object(
  {
    datasetName: Type.Optional(
      Type.String({
        description:
          'datasetName is Name of the dataset stored as metadata -> name on the dataset for Flocker should be considered as deprecated',
      }),
    ),
    datasetUUID: Type.Optional(
      Type.String({
        description:
          'datasetUUID is the UUID of the dataset. This is unique identifier of a Flocker dataset',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.FlockerVolumeSource',
    description:
      'Represents a Flocker volume mounted by the Flocker agent. One and only one of datasetName and datasetUUID should be set. Flocker volumes do not support ownership management or SELinux relabeling.',
  },
)

export type IoK8sApiCoreV1FlockerVolumeSource = Static<
  typeof IoK8sApiCoreV1FlockerVolumeSourceSchema
>

export const IoK8sApiCoreV1GCEPersistentDiskVolumeSourceSchema = Type.Object(
  {
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is filesystem type of the volume that you want to mount. Tip: Ensure that the filesystem type is supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk',
      }),
    ),
    partition: Type.Optional(
      Type.Integer({
        description:
          'partition is the partition in the volume that you want to mount. If omitted, the default is to mount by volume name. Examples: For volume /dev/sda1, you specify the partition as "1". Similarly, the volume partition for /dev/sda is "0" (or you can leave the property empty). More info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk',
      }),
    ),
    pdName: Type.Optional(
      Type.String({
        description:
          'pdName is unique name of the PD resource in GCE. Used to identify the disk in GCE. More info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk',
        default: '',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly here will force the ReadOnly setting in VolumeMounts. Defaults to false. More info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.GCEPersistentDiskVolumeSource',
    description:
      'Represents a Persistent Disk resource in Google Compute Engine.\n\nA GCE PD must exist before mounting to a container. The disk must also be in the same GCE project and zone as the kubelet. A GCE PD can only be mounted as read/write once or read-only many times. GCE PDs support ownership management and SELinux relabeling.',
  },
)

export type IoK8sApiCoreV1GCEPersistentDiskVolumeSource = Static<
  typeof IoK8sApiCoreV1GCEPersistentDiskVolumeSourceSchema
>

export const IoK8sApiCoreV1GlusterfsPersistentVolumeSourceSchema = Type.Object(
  {
    endpoints: Type.Optional(
      Type.String({
        description:
          'endpoints is the endpoint name that details Glusterfs topology. More info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod',
        default: '',
      }),
    ),
    endpointsNamespace: Type.Optional(
      Type.String({
        description:
          'endpointsNamespace is the namespace that contains Glusterfs endpoint. If this field is empty, the EndpointNamespace defaults to the same namespace as the bound PVC. More info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod',
      }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          'path is the Glusterfs volume path. More info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod',
        default: '',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly here will force the Glusterfs volume to be mounted with read-only permissions. Defaults to false. More info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.GlusterfsPersistentVolumeSource',
    description:
      'Represents a Glusterfs mount that lasts the lifetime of a pod. Glusterfs volumes do not support ownership management or SELinux relabeling.',
  },
)

export type IoK8sApiCoreV1GlusterfsPersistentVolumeSource = Static<
  typeof IoK8sApiCoreV1GlusterfsPersistentVolumeSourceSchema
>

export const IoK8sApiCoreV1HostPathVolumeSourceSchema = Type.Object(
  {
    path: Type.Optional(
      Type.String({
        description:
          'path of the directory on the host. If the path is a symlink, it will follow the link to the real path. More info: https://kubernetes.io/docs/concepts/storage/volumes#hostpath',
        default: '',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'type for HostPath Volume Defaults to "" More info: https://kubernetes.io/docs/concepts/storage/volumes#hostpath',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.HostPathVolumeSource',
    description:
      'Represents a host path mapped into a pod. Host path volumes do not support ownership management or SELinux relabeling.',
  },
)

export type IoK8sApiCoreV1HostPathVolumeSource = Static<
  typeof IoK8sApiCoreV1HostPathVolumeSourceSchema
>

export const IoK8sApiCoreV1ISCSIPersistentVolumeSourceSchema = Type.Object(
  {
    chapAuthDiscovery: Type.Optional(
      Type.Boolean({
        description:
          'chapAuthDiscovery defines whether support iSCSI Discovery CHAP authentication',
      }),
    ),
    chapAuthSession: Type.Optional(
      Type.Boolean({
        description: 'chapAuthSession defines whether support iSCSI Session CHAP authentication',
      }),
    ),
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is the filesystem type of the volume that you want to mount. Tip: Ensure that the filesystem type is supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://kubernetes.io/docs/concepts/storage/volumes#iscsi',
      }),
    ),
    initiatorName: Type.Optional(
      Type.String({
        description:
          'initiatorName is the custom iSCSI Initiator Name. If initiatorName is specified with iscsiInterface simultaneously, new iSCSI interface <target portal>:<volume name> will be created for the connection.',
      }),
    ),
    iqn: Type.Optional(
      Type.String({ description: 'iqn is Target iSCSI Qualified Name.', default: '' }),
    ),
    iscsiInterface: Type.Optional(
      Type.String({
        description:
          "iscsiInterface is the interface Name that uses an iSCSI transport. Defaults to 'default' (tcp).",
        default: 'default',
      }),
    ),
    lun: Type.Optional(
      Type.Integer({ description: 'lun is iSCSI Target Lun number.', default: 0 }),
    ),
    portals: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'portals is the iSCSI Target Portal List. The Portal is either an IP or ip_addr:port if the port is other than default (typically TCP ports 860 and 3260).',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly here will force the ReadOnly setting in VolumeMounts. Defaults to false.',
      }),
    ),
    secretRef: Type.Optional(IoK8sApiCoreV1SecretReferenceSchema),
    targetPortal: Type.Optional(
      Type.String({
        description:
          'targetPortal is iSCSI Target Portal. The Portal is either an IP or ip_addr:port if the port is other than default (typically TCP ports 860 and 3260).',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.ISCSIPersistentVolumeSource',
    description:
      'ISCSIPersistentVolumeSource represents an ISCSI disk. ISCSI volumes can only be mounted as read/write once. ISCSI volumes support ownership management and SELinux relabeling.',
  },
)

export type IoK8sApiCoreV1ISCSIPersistentVolumeSource = Static<
  typeof IoK8sApiCoreV1ISCSIPersistentVolumeSourceSchema
>

export const IoK8sApiCoreV1LocalVolumeSourceSchema = Type.Object(
  {
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is the filesystem type to mount. It applies only when the Path is a block device. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". The default value is to auto-select a filesystem if unspecified.',
      }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          'path of the full path to the volume on the node. It can be either a directory or block device (disk, partition, ...).',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.LocalVolumeSource',
    description: 'Local represents directly-attached storage with node affinity',
  },
)

export type IoK8sApiCoreV1LocalVolumeSource = Static<typeof IoK8sApiCoreV1LocalVolumeSourceSchema>

export const IoK8sApiCoreV1NFSVolumeSourceSchema = Type.Object(
  {
    path: Type.Optional(
      Type.String({
        description:
          'path that is exported by the NFS server. More info: https://kubernetes.io/docs/concepts/storage/volumes#nfs',
        default: '',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly here will force the NFS export to be mounted with read-only permissions. Defaults to false. More info: https://kubernetes.io/docs/concepts/storage/volumes#nfs',
      }),
    ),
    server: Type.Optional(
      Type.String({
        description:
          'server is the hostname or IP address of the NFS server. More info: https://kubernetes.io/docs/concepts/storage/volumes#nfs',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.NFSVolumeSource',
    description:
      'Represents an NFS mount that lasts the lifetime of a pod. NFS volumes do not support ownership management or SELinux relabeling.',
  },
)

export type IoK8sApiCoreV1NFSVolumeSource = Static<typeof IoK8sApiCoreV1NFSVolumeSourceSchema>

export const IoK8sApiCoreV1NodeSelectorRequirementSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description: 'key is the label key that the selector applies to.',
        default: '',
      }),
    ),
    operator: Type.Optional(
      Type.String({
        description:
          "operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists, DoesNotExist. Gt, and Lt.",
        default: '',
      }),
    ),
    values: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'values is an array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty. If the operator is Gt or Lt, the values array must have a single element, which will be interpreted as an integer. This array is replaced during a strategic merge patch.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.NodeSelectorRequirement',
    description:
      'A node selector requirement is a selector that contains values, a key, and an operator that relates the key and values.',
  },
)

export type IoK8sApiCoreV1NodeSelectorRequirement = Static<
  typeof IoK8sApiCoreV1NodeSelectorRequirementSchema
>

export const IoK8sApiCoreV1NodeSelectorTermSchema = Type.Object(
  {
    matchExpressions: Type.Optional(
      Type.Array(IoK8sApiCoreV1NodeSelectorRequirementSchema, {
        description: "matchExpressions is a list of node selector requirements by node's labels.",
      }),
    ),
    matchFields: Type.Optional(
      Type.Array(IoK8sApiCoreV1NodeSelectorRequirementSchema, {
        description: "matchFields is a list of node selector requirements by node's fields.",
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.NodeSelectorTerm',
    description:
      'A null or empty node selector term matches no objects. The requirements of them are ANDed. The TopologySelectorTerm type implements a subset of the NodeSelectorTerm.',
  },
)

export type IoK8sApiCoreV1NodeSelectorTerm = Static<typeof IoK8sApiCoreV1NodeSelectorTermSchema>

export const IoK8sApiCoreV1NodeSelectorSchema = Type.Object(
  {
    nodeSelectorTerms: Type.Array(IoK8sApiCoreV1NodeSelectorTermSchema, {
      description:
        'nodeSelectorTerms is a list of node selector terms. The terms are ORed. Required. A list of node selector terms. The terms are ORed.',
    }),
  },
  {
    ref: 'io.k8s.api.core.v1.NodeSelector',
    description:
      'A node selector represents the union of the results of one or more label queries over a set of nodes; that is, it represents the OR of the selectors represented by the node selector terms.',
  },
)

export type IoK8sApiCoreV1NodeSelector = Static<typeof IoK8sApiCoreV1NodeSelectorSchema>

export const IoK8sApiCoreV1ObjectReferenceSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({ description: 'apiVersion is API version of the referent.' }),
    ),
    fieldPath: Type.Optional(
      Type.String({
        description:
          'fieldPath if referring to a piece of an object instead of an entire object, this string should contain a valid JSON/Go field access statement, such as desiredState.manifest.containers[2]. For example, if the object reference is to a container within a pod, this would take on a value like: "spec.containers{name}" (where "name" refers to the name of the container that triggered the event) or if no container name is specified "spec.containers[2]" (container with index 2 in this pod). This syntax is chosen only to have some well-defined way of referencing a part of an object.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'kind of the referent. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'name of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
      }),
    ),
    namespace: Type.Optional(
      Type.String({
        description:
          'namespace of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/',
      }),
    ),
    resourceVersion: Type.Optional(
      Type.String({
        description:
          'resourceVersion is the specific resourceVersion to which this reference is made, if any. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency',
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'uid of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#uids',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.ObjectReference',
    description:
      'ObjectReference contains enough information to let you inspect or modify the referred object.',
  },
)

export type IoK8sApiCoreV1ObjectReference = Static<typeof IoK8sApiCoreV1ObjectReferenceSchema>

export const IoK8sApimachineryPkgApiResourceQuantitySchema = Type.Union(
  [Type.String(), Type.Number()],
  {
    ref: 'io.k8s.apimachinery.pkg.api.resource.Quantity',
    description:
      'Quantity is a fixed-point representation of a number. It provides convenient marshaling/unmarshaling in JSON and YAML, in addition to String() and AsInt64() accessors.\n\nThe serialization format is:\n\n- `<quantity>`: `<signedNumber><suffix>`\n\n- `<digit>`: `0 | 1 | ... | 9`\n\n- `<digits>`: `<digit> | <digit><digits>`\n\n- `<number>`: `<digits> | <digits>.<digits> | <digits>. | .<digits>`\n\n- `<sign>`: `"+" | "-"`\n\n- `<signedNumber>`: `<number> | <sign><number>`\n\n- `<signedDigits>`: `<digits> | <sign><digits>`\n\n- `<suffix>`: `<binarySI> | <decimalExponent> | <decimalSI>`\n\n- `<binarySI>`: `Ki | Mi | Gi | Ti | Pi | Ei`\n\n- `<decimalSI>`: `n | u | m | "" | k | M | G | T | P | E`\n\n- `<decimalExponent>`: `"e" <signedDigits> | "E" <signedDigits>`\n\nNote that `<suffix>` may be empty, from the `""` case in `<decimalSI>`. For `<binarySI>`, 1024 = 1Ki but 1000 = 1k; I didn\'t choose the capitalization. See http://physics.nist.gov/cuu/Units/binary.html.\n\nA decimal quantity is not capped at 2^63-1 in magnitude, and no quantity is limited to three decimal places: "18446744073709551616" keeps its value, and "1.2345" keeps its precision (String reports it as "1234500u"). Parsing does cap a binarySI quantity, silently, at 2^63-1: "8Ei" parses as 2^63-1. Parsing keeps at most 29 significant digits, enough for any int64 value at nano precision, and rounds any precision beyond this away from zero. Parsing also preserves a value only down to nano, rounding a finer non-zero value away from zero, so "0.9n" becomes "1n". Parsing saturates the exponent to [-2147483647, 2147483647] after accounting for any digits after the decimal point, so "0.01e2147483649" keeps its value but "1e4294967297" parses as 1e2147483647. The int64 accessors round and may overflow on top of that: see Value, MilliValue and ScaledValue.\n\nWhen a Quantity is parsed from a string, it will remember the type of suffix it had, and will use the same type again when it is serialized.\n\nBefore serializing, Quantity will be put in "canonical form". This means that Exponent/suffix will be adjusted up or down (with a corresponding increase or decrease in Mantissa) such that:\n\n- No precision is lost\n\n- No fractional digits will be emitted\n\n- The exponent (or suffix) is as large as possible.\n\nThe sign will be omitted unless the number is negative.\n\nExamples:\n\n- 1.5 will be serialized as "1500m"\n\n- 1.5Gi will be serialized as "1536Mi"\n\nNote that the quantity will NEVER be internally represented by a floating point number. That is the whole point of this exercise.\n\nNon-canonical values will still parse as long as they are well formed, but will be re-emitted in their canonical form. (So always use canonical form, or don\'t diff.)\n\nThis format is intended to make it difficult to use these numbers without writing some sort of special handling code in the hopes that that will cause implementors to also use a fixed point implementation.',
  },
)

export type IoK8sApimachineryPkgApiResourceQuantity = Static<
  typeof IoK8sApimachineryPkgApiResourceQuantitySchema
>

export const IoK8sApiCoreV1VolumeNodeAffinitySchema = Type.Object(
  { required: IoK8sApiCoreV1NodeSelectorSchema },
  {
    ref: 'io.k8s.api.core.v1.VolumeNodeAffinity',
    description:
      'VolumeNodeAffinity defines constraints that limit what nodes this volume can be accessed from.',
  },
)

export type IoK8sApiCoreV1VolumeNodeAffinity = Static<typeof IoK8sApiCoreV1VolumeNodeAffinitySchema>

export const IoK8sApiCoreV1PhotonPersistentDiskVolumeSourceSchema = Type.Object(
  {
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
      }),
    ),
    pdID: Type.Optional(
      Type.String({
        description: 'pdID is the ID that identifies Photon Controller persistent disk',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.PhotonPersistentDiskVolumeSource',
    description: 'Represents a Photon Controller persistent disk resource.',
  },
)

export type IoK8sApiCoreV1PhotonPersistentDiskVolumeSource = Static<
  typeof IoK8sApiCoreV1PhotonPersistentDiskVolumeSourceSchema
>

export const IoK8sApiCoreV1PortworxVolumeSourceSchema = Type.Object(
  {
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType represents the filesystem type to mount Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs". Implicitly inferred to be "ext4" if unspecified.',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
      }),
    ),
    volumeID: Type.Optional(
      Type.String({ description: 'volumeID uniquely identifies a Portworx volume', default: '' }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.PortworxVolumeSource',
    description: 'PortworxVolumeSource represents a Portworx volume resource.',
  },
)

export type IoK8sApiCoreV1PortworxVolumeSource = Static<
  typeof IoK8sApiCoreV1PortworxVolumeSourceSchema
>

export const IoK8sApiCoreV1QuobyteVolumeSourceSchema = Type.Object(
  {
    group: Type.Optional(
      Type.String({ description: 'group to map volume access to Default is no group' }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly here will force the Quobyte volume to be mounted with read-only permissions. Defaults to false.',
      }),
    ),
    registry: Type.Optional(
      Type.String({
        description:
          'registry represents a single or multiple Quobyte Registry services specified as a string as host:port pair (multiple entries are separated with commas) which acts as the central registry for volumes',
        default: '',
      }),
    ),
    tenant: Type.Optional(
      Type.String({
        description:
          'tenant owning the given Quobyte volume in the Backend Used with dynamically provisioned Quobyte volumes, value is set by the plugin',
      }),
    ),
    user: Type.Optional(
      Type.String({ description: 'user to map volume access to Defaults to serivceaccount user' }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'volume is a string that references an already created Quobyte volume by name.',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.QuobyteVolumeSource',
    description:
      'Represents a Quobyte mount that lasts the lifetime of a pod. Quobyte volumes do not support ownership management or SELinux relabeling.',
  },
)

export type IoK8sApiCoreV1QuobyteVolumeSource = Static<
  typeof IoK8sApiCoreV1QuobyteVolumeSourceSchema
>

export const IoK8sApiCoreV1RBDPersistentVolumeSourceSchema = Type.Object(
  {
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is the filesystem type of the volume that you want to mount. Tip: Ensure that the filesystem type is supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://kubernetes.io/docs/concepts/storage/volumes#rbd',
      }),
    ),
    image: Type.Optional(
      Type.String({
        description:
          'image is the rados image name. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
        default: '',
      }),
    ),
    keyring: Type.Optional(
      Type.String({
        description:
          'keyring is the path to key ring for RBDUser. Default is /etc/ceph/keyring. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
        default: '/etc/ceph/keyring',
      }),
    ),
    monitors: Type.Array(Type.String(), {
      description:
        'monitors is a collection of Ceph monitors. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
    }),
    pool: Type.Optional(
      Type.String({
        description:
          'pool is the rados pool name. Default is rbd. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
        default: 'rbd',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly here will force the ReadOnly setting in VolumeMounts. Defaults to false. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
      }),
    ),
    secretRef: Type.Optional(IoK8sApiCoreV1SecretReferenceSchema),
    user: Type.Optional(
      Type.String({
        description:
          'user is the rados user name. Default is admin. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
        default: 'admin',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.RBDPersistentVolumeSource',
    description:
      'Represents a Rados Block Device mount that lasts the lifetime of a pod. RBD volumes support ownership management and SELinux relabeling.',
  },
)

export type IoK8sApiCoreV1RBDPersistentVolumeSource = Static<
  typeof IoK8sApiCoreV1RBDPersistentVolumeSourceSchema
>

export const IoK8sApiCoreV1ScaleIOPersistentVolumeSourceSchema = Type.Object(
  {
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Default is "xfs"',
        default: 'xfs',
      }),
    ),
    gateway: Type.Optional(
      Type.String({
        description: 'gateway is the host address of the ScaleIO API Gateway.',
        default: '',
      }),
    ),
    protectionDomain: Type.Optional(
      Type.String({
        description:
          'protectionDomain is the name of the ScaleIO Protection Domain for the configured storage.',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
      }),
    ),
    secretRef: Type.Optional(IoK8sApiCoreV1SecretReferenceSchema),
    sslEnabled: Type.Optional(
      Type.Boolean({
        description:
          'sslEnabled is the flag to enable/disable SSL communication with Gateway, default false',
      }),
    ),
    storageMode: Type.Optional(
      Type.String({
        description:
          'storageMode indicates whether the storage for a volume should be ThickProvisioned or ThinProvisioned. Default is ThinProvisioned.',
        default: 'ThinProvisioned',
      }),
    ),
    storagePool: Type.Optional(
      Type.String({
        description:
          'storagePool is the ScaleIO Storage Pool associated with the protection domain.',
      }),
    ),
    system: Type.Optional(
      Type.String({
        description: 'system is the name of the storage system as configured in ScaleIO.',
        default: '',
      }),
    ),
    volumeName: Type.String({
      description:
        'volumeName is the name of a volume already created in the ScaleIO system that is associated with this volume source.',
    }),
  },
  {
    ref: 'io.k8s.api.core.v1.ScaleIOPersistentVolumeSource',
    description: 'ScaleIOPersistentVolumeSource represents a persistent ScaleIO volume',
  },
)

export type IoK8sApiCoreV1ScaleIOPersistentVolumeSource = Static<
  typeof IoK8sApiCoreV1ScaleIOPersistentVolumeSourceSchema
>

export const IoK8sApiCoreV1StorageOSPersistentVolumeSourceSchema = Type.Object(
  {
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
      }),
    ),
    secretRef: Type.Optional(IoK8sApiCoreV1ObjectReferenceSchema),
    volumeName: Type.String({
      description:
        'volumeName is the human-readable name of the StorageOS volume.  Volume names are only unique within a namespace.',
    }),
    volumeNamespace: Type.Optional(
      Type.String({
        description:
          'volumeNamespace specifies the scope of the volume within StorageOS.  If no namespace is specified then the Pod\'s namespace will be used.  This allows the Kubernetes name scoping to be mirrored within StorageOS for tighter integration. Set VolumeName to any name to override the default behaviour. Set to "default" if you are not using namespaces within StorageOS. Namespaces that do not pre-exist within StorageOS will be created.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.StorageOSPersistentVolumeSource',
    description: 'Represents a StorageOS persistent volume resource.',
  },
)

export type IoK8sApiCoreV1StorageOSPersistentVolumeSource = Static<
  typeof IoK8sApiCoreV1StorageOSPersistentVolumeSourceSchema
>

export const IoK8sApiCoreV1VsphereVirtualDiskVolumeSourceSchema = Type.Object(
  {
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
      }),
    ),
    storagePolicyID: Type.Optional(
      Type.String({
        description:
          'storagePolicyID is the storage Policy Based Management (SPBM) profile ID associated with the StoragePolicyName.',
      }),
    ),
    storagePolicyName: Type.Optional(
      Type.String({
        description:
          'storagePolicyName is the storage Policy Based Management (SPBM) profile name.',
      }),
    ),
    volumePath: Type.Optional(
      Type.String({
        description: 'volumePath is the path that identifies vSphere volume vmdk',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.VsphereVirtualDiskVolumeSource',
    description: 'Represents a vSphere volume resource.',
  },
)

export type IoK8sApiCoreV1VsphereVirtualDiskVolumeSource = Static<
  typeof IoK8sApiCoreV1VsphereVirtualDiskVolumeSourceSchema
>

export const IoK8sApiCoreV1PersistentVolumeSpecSchema = Type.Object(
  {
    accessModes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'accessModes contains all ways the volume can be mounted. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#access-modes',
      }),
    ),
    awsElasticBlockStore: Type.Optional(IoK8sApiCoreV1AWSElasticBlockStoreVolumeSourceSchema),
    azureDisk: Type.Optional(IoK8sApiCoreV1AzureDiskVolumeSourceSchema),
    azureFile: Type.Optional(IoK8sApiCoreV1AzureFilePersistentVolumeSourceSchema),
    capacity: Type.Optional(
      Type.Record(Type.String(), IoK8sApimachineryPkgApiResourceQuantitySchema, {
        description:
          "capacity is the description of the persistent volume's resources and capacity. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#capacity",
      }),
    ),
    cephfs: Type.Optional(IoK8sApiCoreV1CephFSPersistentVolumeSourceSchema),
    cinder: Type.Optional(IoK8sApiCoreV1CinderPersistentVolumeSourceSchema),
    claimRef: Type.Optional(IoK8sApiCoreV1ObjectReferenceSchema),
    csi: Type.Optional(IoK8sApiCoreV1CSIPersistentVolumeSourceSchema),
    fc: Type.Optional(IoK8sApiCoreV1FCVolumeSourceSchema),
    flexVolume: Type.Optional(IoK8sApiCoreV1FlexPersistentVolumeSourceSchema),
    flocker: Type.Optional(IoK8sApiCoreV1FlockerVolumeSourceSchema),
    gcePersistentDisk: Type.Optional(IoK8sApiCoreV1GCEPersistentDiskVolumeSourceSchema),
    glusterfs: Type.Optional(IoK8sApiCoreV1GlusterfsPersistentVolumeSourceSchema),
    hostPath: Type.Optional(IoK8sApiCoreV1HostPathVolumeSourceSchema),
    iscsi: Type.Optional(IoK8sApiCoreV1ISCSIPersistentVolumeSourceSchema),
    local: Type.Optional(IoK8sApiCoreV1LocalVolumeSourceSchema),
    mountOptions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'mountOptions is the list of mount options, e.g. ["ro", "soft"]. Not validated - mount will simply fail if one is invalid. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes/#mount-options',
      }),
    ),
    nfs: Type.Optional(IoK8sApiCoreV1NFSVolumeSourceSchema),
    nodeAffinity: Type.Optional(IoK8sApiCoreV1VolumeNodeAffinitySchema),
    persistentVolumeReclaimPolicy: Type.Optional(
      Type.String({
        description:
          'persistentVolumeReclaimPolicy defines what happens to a persistent volume when released from its claim. Valid options are Retain (default for manually created PersistentVolumes), Delete (default for dynamically provisioned PersistentVolumes), and Recycle (deprecated). Recycle must be supported by the volume plugin underlying this PersistentVolume. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#reclaiming',
      }),
    ),
    photonPersistentDisk: Type.Optional(IoK8sApiCoreV1PhotonPersistentDiskVolumeSourceSchema),
    portworxVolume: Type.Optional(IoK8sApiCoreV1PortworxVolumeSourceSchema),
    quobyte: Type.Optional(IoK8sApiCoreV1QuobyteVolumeSourceSchema),
    rbd: Type.Optional(IoK8sApiCoreV1RBDPersistentVolumeSourceSchema),
    scaleIO: Type.Optional(IoK8sApiCoreV1ScaleIOPersistentVolumeSourceSchema),
    storageClassName: Type.Optional(
      Type.String({
        description:
          'storageClassName is the name of StorageClass to which this persistent volume belongs. Empty value means that this volume does not belong to any StorageClass.',
      }),
    ),
    storageos: Type.Optional(IoK8sApiCoreV1StorageOSPersistentVolumeSourceSchema),
    volumeAttributesClassName: Type.Optional(
      Type.String({
        description:
          'volumeAttributesClassName is the name of VolumeAttributesClass to which this persistent volume belongs. Empty value is not allowed. When this field is not set, it indicates that this volume does not belong to any VolumeAttributesClass. This field is mutable and can be changed by the CSI driver after a volume has been updated successfully to a new class. For an unbound PersistentVolume, the volumeAttributesClassName will be matched with unbound PersistentVolumeClaims during the binding process.',
      }),
    ),
    volumeMode: Type.Optional(
      Type.String({
        description:
          'volumeMode defines if a volume is intended to be used with a formatted filesystem or to remain in raw block state. Value of Filesystem is implied when not included in spec.',
      }),
    ),
    vsphereVolume: Type.Optional(IoK8sApiCoreV1VsphereVirtualDiskVolumeSourceSchema),
  },
  {
    ref: 'io.k8s.api.core.v1.PersistentVolumeSpec',
    description: 'PersistentVolumeSpec is the specification of a persistent volume.',
  },
)

export type IoK8sApiCoreV1PersistentVolumeSpec = Static<
  typeof IoK8sApiCoreV1PersistentVolumeSpecSchema
>

export const IoK8sApiCoreV1TopologySelectorLabelRequirementSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description: 'key is the label key that the selector applies to.',
        default: '',
      }),
    ),
    values: Type.Array(Type.String(), {
      description:
        'values is an array of string values. One value must match the label to be selected. Each entry in values is ORed.',
    }),
  },
  {
    ref: 'io.k8s.api.core.v1.TopologySelectorLabelRequirement',
    description:
      'A topology selector requirement is a selector that matches given label. This is an alpha feature and may change in the future.',
  },
)

export type IoK8sApiCoreV1TopologySelectorLabelRequirement = Static<
  typeof IoK8sApiCoreV1TopologySelectorLabelRequirementSchema
>

export const IoK8sApiCoreV1TopologySelectorTermSchema = Type.Object(
  {
    matchLabelExpressions: Type.Optional(
      Type.Array(IoK8sApiCoreV1TopologySelectorLabelRequirementSchema, {
        description:
          'matchLabelExpressions is a list of topology selector requirements by labels. Usage: Fields of type []TopologySelectorTerm must be listType=atomic. A list of topology selector requirements by labels.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.TopologySelectorTerm',
    description:
      'A topology selector term represents the result of label queries. A null or empty topology selector term matches no objects. The requirements of them are ANDed. It provides a subset of functionality as NodeSelectorTerm. This is an alpha feature and may change in the future.',
  },
)

export type IoK8sApiCoreV1TopologySelectorTerm = Static<
  typeof IoK8sApiCoreV1TopologySelectorTermSchema
>

export const IoK8sApimachineryPkgApisMetaV1TimeSchema = Type.String({
  ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.Time',
  format: 'date-time',
  description:
    'Time is a wrapper around time.Time which supports correct marshaling to YAML and JSON.  Wrappers are provided for many of the factory methods that the time package offers.',
})

export type IoK8sApimachineryPkgApisMetaV1Time = Static<
  typeof IoK8sApimachineryPkgApisMetaV1TimeSchema
>

export const IoK8sApimachineryPkgApisMetaV1FieldsV1Schema = Type.Object(
  {},
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.FieldsV1',
    description:
      "FieldsV1 stores a set of fields in a data structure like a Trie, in JSON format.\n\nEach key is either a '.' representing the field itself, and will always map to an empty set, or a string representing a sub-field or item. The string will follow one of these four formats: 'f:<name>', where <name> is the name of a field in a struct, or key in a map 'v:<value>', where <value> is the exact json formatted value of a list item 'i:<index>', where <index> is position of a item in a list 'k:<keys>', where <keys> is a map of  a list item's key fields to their unique values If a key maps to an empty Fields value, the field that key represents is part of the set.\n\nThe exact format is defined in sigs.k8s.io/structured-merge-diff",
  },
)

export type IoK8sApimachineryPkgApisMetaV1FieldsV1 = Static<
  typeof IoK8sApimachineryPkgApisMetaV1FieldsV1Schema
>

export const IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the version of this resource that this field set applies to. The format is "group/version" just like the top-level APIVersion field. It is necessary to track the version of a field set because it cannot be automatically converted.',
      }),
    ),
    fieldsType: Type.Optional(
      Type.String({
        description:
          'FieldsType is the discriminator for the different fields format and version. There is currently only one possible value: "FieldsV1"',
      }),
    ),
    fieldsV1: Type.Optional(IoK8sApimachineryPkgApisMetaV1FieldsV1Schema),
    manager: Type.Optional(
      Type.String({
        description: 'Manager is an identifier of the workflow managing these fields.',
      }),
    ),
    operation: Type.Optional(
      Type.String({
        description:
          "Operation is the type of operation which lead to this ManagedFieldsEntry being created. The only valid values for this field are 'Apply' and 'Update'.",
      }),
    ),
    subresource: Type.Optional(
      Type.String({
        description:
          'Subresource is the name of the subresource used to update that object, or empty string if the object was updated through the main resource. The value of this field is used to distinguish between managers, even if they share the same name. For example, a status update will be distinct from a regular update using the same manager name. Note that the APIVersion field is not related to the Subresource field and it always corresponds to the version of the main resource.',
      }),
    ),
    time: Type.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
  },
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.ManagedFieldsEntry',
    description:
      'ManagedFieldsEntry is a workflow-id, a FieldSet and the group version of the resource that the fieldset applies to.',
  },
)

export type IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntry = Static<
  typeof IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema
>

export const IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({ description: 'API version of the referent.', default: '' }),
    ),
    blockOwnerDeletion: Type.Optional(
      Type.Boolean({
        description:
          'If true, AND if the owner has the "foregroundDeletion" finalizer, then the owner cannot be deleted from the key-value store until this reference is removed. See https://kubernetes.io/docs/concepts/architecture/garbage-collection/#foreground-deletion for how the garbage collector interacts with this field and enforces the foreground deletion. Defaults to false. To set this field, a user needs "delete" permission of the owner, otherwise 422 (Unprocessable Entity) will be returned.',
      }),
    ),
    controller: Type.Optional(
      Type.Boolean({ description: 'If true, this reference points to the managing controller.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind of the referent. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
        default: '',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names',
        default: '',
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'UID of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.OwnerReference',
    description:
      'OwnerReference contains enough information to let you identify an owning object. An owning object must be in the same namespace as the dependent, or be cluster-scoped, so there is no namespace field.',
  },
)

export type IoK8sApimachineryPkgApisMetaV1OwnerReference = Static<
  typeof IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema
>

export const IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Annotations is an unstructured key value map stored with a resource that may be set by external tools to store and retrieve arbitrary metadata. They are not queryable and should be preserved when modifying objects. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations',
      }),
    ),
    creationTimestamp: Type.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    deletionGracePeriodSeconds: Type.Optional(
      Type.Integer({
        description:
          'Number of seconds allowed for this object to gracefully terminate before it will be removed from the system. Only set when deletionTimestamp is also set. May only be shortened. Read-only.',
      }),
    ),
    deletionTimestamp: Type.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    finalizers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Must be empty before the object is deleted from the registry. Each entry is an identifier for the responsible component that will remove the entry from the list. If the deletionTimestamp of the object is non-nil, entries in this list can only be removed. Finalizers may be processed and removed in any order.  Order is NOT enforced because it introduces significant risk of stuck finalizers. finalizers is a shared field, any actor with permission can reorder it. If the finalizer list is processed in order, then this can lead to a situation in which the component responsible for the first finalizer in the list is waiting for a signal (field value, external system, or other) produced by a component responsible for a finalizer later in the list, resulting in a deadlock. Without enforced ordering finalizers are free to order amongst themselves and are not vulnerable to ordering changes in the list.',
      }),
    ),
    generateName: Type.Optional(
      Type.String({
        description:
          'GenerateName is an optional prefix, used by the server, to generate a unique name ONLY IF the Name field has not been provided. If this field is used, the name returned to the client will be different than the name passed. This value will also be combined with a unique suffix. The provided value has the same validation rules as the Name field, and may be truncated by the length of the suffix required to make the value unique on the server.\n\nIf this field is specified and the generated name exists, the server will return a 409.\n\nApplied only if Name is not specified. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#idempotency',
      }),
    ),
    generation: Type.Optional(
      Type.Integer({
        description:
          'A sequence number representing a specific generation of the desired state. Populated by the system. Read-only.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Map of string keys and values that can be used to organize and categorize (scope and select) objects. May match selectors of replication controllers and services. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels',
      }),
    ),
    managedFields: Type.Optional(
      Type.Array(IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema, {
        description:
          "ManagedFields maps workflow-id and version to the set of fields that are managed by that workflow. This is mostly for internal housekeeping, and users typically shouldn't need to set or understand this field. A workflow can be the user's name, a controller's name, or the name of a specific apply path like \"ci-cd\". The set of fields is always in the version that the workflow used when modifying the object.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name must be unique within a namespace. Is required when creating resources, although some resources may allow a client to request the generation of an appropriate name automatically. Name is primarily intended for creation idempotence and configuration definition. Cannot be updated. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names',
      }),
    ),
    namespace: Type.Optional(
      Type.String({
        description:
          'Namespace defines the space within which each name must be unique. An empty namespace is equivalent to the "default" namespace, but "default" is the canonical representation. Not all objects are required to be scoped to a namespace - the value of this field for those objects will be empty.\n\nMust be a DNS_LABEL. Cannot be updated. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces',
      }),
    ),
    ownerReferences: Type.Optional(
      Type.Array(IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema, {
        description:
          'List of objects depended by this object. If ALL objects in the list have been deleted, this object will be garbage collected. If this object is managed by a controller, then an entry in this list will point to this controller, with the controller field set to true. There cannot be more than one managing controller.',
      }),
    ),
    resourceVersion: Type.Optional(
      Type.String({
        description:
          'An opaque value that represents the internal version of this object that can be used by clients to determine when objects have changed. May be used for optimistic concurrency, change detection, and the watch operation on a resource or set of resources. Clients must treat these values as opaque and passed unmodified back to the server. They may only be valid for a particular resource or set of resources.\n\nPopulated by the system. Read-only. Value must be treated as opaque by clients and . More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency',
      }),
    ),
    selfLink: Type.Optional(
      Type.String({
        description:
          'Deprecated: selfLink is a legacy read-only field that is no longer populated by the system.',
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'UID is the unique in time and space value for this object. It is typically generated by the server on successful creation of a resource and is not allowed to change on PUT operations.\n\nPopulated by the system. Read-only. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
      }),
    ),
  },
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.ObjectMeta',
    description:
      'ObjectMeta is metadata that all persisted resources must have, which includes all objects users must create.',
  },
)

export type IoK8sApimachineryPkgApisMetaV1ObjectMeta = Static<
  typeof IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema
>

export const IoK8sApiStorageV1TokenRequestSchema = Type.Object(
  {
    audience: Type.Optional(
      Type.String({
        description:
          'audience is the intended audience of the token in "TokenRequestSpec". It will default to the audiences of kube apiserver.',
        default: '',
      }),
    ),
    expirationSeconds: Type.Optional(
      Type.Integer({
        description:
          'expirationSeconds is the duration of validity of the token in "TokenRequestSpec". It has the same default value of "ExpirationSeconds" in "TokenRequestSpec".',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.storage.v1.TokenRequest',
    description: 'TokenRequest contains parameters of a service account token.',
  },
)

export type IoK8sApiStorageV1TokenRequest = Static<typeof IoK8sApiStorageV1TokenRequestSchema>

export const IoK8sApiStorageV1CSIDriverSpecSchema = Type.Object(
  {
    attachRequired: Type.Optional(
      Type.Boolean({
        description:
          'attachRequired indicates this CSI volume driver requires an attach operation (because it implements the CSI ControllerPublishVolume() method), and that the Kubernetes attach detach controller should call the attach volume interface which checks the volumeattachment status and waits until the volume is attached before proceeding to mounting. The CSI external-attacher coordinates with CSI volume driver and updates the volumeattachment status when the attach operation is complete. If the value is specified to false, the attach operation will be skipped. Otherwise the attach operation will be called.\n\nThis field is immutable.',
      }),
    ),
    fsGroupPolicy: Type.Optional(
      Type.String({
        description:
          "fsGroupPolicy defines if the underlying volume supports changing ownership and permission of the volume before being mounted. Refer to the specific FSGroupPolicy values for additional details.\n\nThis field was immutable in Kubernetes < 1.29 and now is mutable.\n\nDefaults to ReadWriteOnceWithFSType, which will examine each volume to determine if Kubernetes should modify ownership and permissions of the volume. With the default policy the defined fsGroup will only be applied if a fstype is defined and the volume's access mode contains ReadWriteOnce.",
      }),
    ),
    nodeAllocatableUpdatePeriodSeconds: Type.Optional(
      Type.Integer({
        description:
          'nodeAllocatableUpdatePeriodSeconds specifies the interval between periodic updates of the CSINode allocatable capacity for this driver. When set, both periodic updates and updates triggered by capacity-related failures are enabled. If not set, no updates occur (neither periodic nor upon detecting capacity-related failures), and the allocatable.count remains static. The minimum allowed value for this field is 10 seconds.\n\nThis feature requires the MutableCSINodeAllocatableCount feature gate to be enabled.\n\nThis field is mutable.',
      }),
    ),
    podInfoOnMount: Type.Optional(
      Type.Boolean({
        description:
          'podInfoOnMount indicates this CSI volume driver requires additional pod information (like podName, podUID, etc.) during mount operations, if set to true. If set to false, pod information will not be passed on mount. Default is false.\n\nThe CSI driver specifies podInfoOnMount as part of driver deployment. If true, Kubelet will pass pod information as VolumeContext in the CSI NodePublishVolume() calls. The CSI driver is responsible for parsing and validating the information passed in as VolumeContext.\n\nThe following VolumeContext will be passed if podInfoOnMount is set to true. This list might grow, but the prefix will be used. "csi.storage.k8s.io/pod.name": pod.Name "csi.storage.k8s.io/pod.namespace": pod.Namespace "csi.storage.k8s.io/pod.uid": string(pod.UID) "csi.storage.k8s.io/ephemeral": "true" if the volume is an ephemeral inline volume\n                                defined by a CSIVolumeSource, otherwise "false"\n\n"csi.storage.k8s.io/ephemeral" is a new feature in Kubernetes 1.16. It is only required for drivers which support both the "Persistent" and "Ephemeral" VolumeLifecycleMode. Other drivers can leave pod info disabled and/or ignore this field. As Kubernetes 1.15 doesn\'t support this field, drivers can only support one mode when deployed on such a cluster and the deployment determines which mode that is, for example via a command line parameter of the driver.\n\nThis field was immutable in Kubernetes < 1.29 and now is mutable.',
      }),
    ),
    preventPodSchedulingIfMissing: Type.Optional(
      Type.Boolean({
        description:
          'preventPodSchedulingIfMissing indicates that the CSI driver wants to prevent pod scheduling if the CSI driver on the node is missing.\n\nEnabling this option will prevent the scheduler (or any other component which embeds default scheduler such as cluster-autoscaler) from scheduling pods to nodes where CSI driver is not installed.\n\nFor components(such as cluster-autoscaler) that embed the scheduler and run pod placement simulations using scheduler plugins, they MUST be aware of CSI driver registration information via CSINode object. They must create simulated CSINode objects in addition to Node objects during scheduling simulation, otherwise if PreventPodSchedulingIfMissing is enabled globally for CSIDriver object, any newly created node may be rejected by the scheduler because of missing CSI driver information from the node.\n\nThis is a beta feature and requires the VolumeLimitScaling feature gate to be enabled. Default is "false".',
      }),
    ),
    requiresRepublish: Type.Optional(
      Type.Boolean({
        description:
          'requiresRepublish indicates the CSI driver wants `NodePublishVolume` being periodically called to reflect any possible change in the mounted volume. This field defaults to false.\n\nNote: After a successful initial NodePublishVolume call, subsequent calls to NodePublishVolume should only update the contents of the volume. New mount points will not be seen by a running container.',
      }),
    ),
    seLinuxMount: Type.Optional(
      Type.Boolean({
        description:
          'seLinuxMount specifies if the CSI driver supports "-o context" mount option.\n\nWhen "true", the CSI driver must ensure that all volumes provided by this CSI driver can be mounted separately with different `-o context` options. This is typical for storage backends that provide volumes as filesystems on block devices or as independent shared volumes. Kubernetes will call NodeStage / NodePublish with "-o context=xyz" mount option when mounting a ReadWriteOncePod volume used in Pod that has explicitly set SELinux context. In the future, it may be expanded to other volume AccessModes. In any case, Kubernetes will ensure that the volume is mounted only with a single SELinux context.\n\nWhen "false", Kubernetes won\'t pass any special SELinux mount options to the driver. This is typical for volumes that represent subdirectories of a bigger shared filesystem.\n\nDefault is "false".',
      }),
    ),
    serviceAccountTokenInSecrets: Type.Optional(
      Type.Boolean({
        description:
          'serviceAccountTokenInSecrets is an opt-in for CSI drivers to indicate that service account tokens should be passed via the Secrets field in NodePublishVolumeRequest instead of the VolumeContext field. The CSI specification provides a dedicated Secrets field for sensitive information like tokens, which is the appropriate mechanism for handling credentials. This addresses security concerns where sensitive tokens were being logged as part of volume context.\n\nWhen "true", kubelet will pass the tokens only in the Secrets field with the key "csi.storage.k8s.io/serviceAccount.tokens". The CSI driver must be updated to read tokens from the Secrets field instead of VolumeContext.\n\nWhen "false" or not set, kubelet will pass the tokens in VolumeContext with the key "csi.storage.k8s.io/serviceAccount.tokens" (existing behavior). This maintains backward compatibility with existing CSI drivers.\n\nThis field can only be set when TokenRequests is configured. The API server will reject CSIDriver specs that set this field without TokenRequests.\n\nDefault behavior if unset is to pass tokens in the VolumeContext field.',
      }),
    ),
    storageCapacity: Type.Optional(
      Type.Boolean({
        description:
          'storageCapacity indicates that the CSI volume driver wants pod scheduling to consider the storage capacity that the driver deployment will report by creating CSIStorageCapacity objects with capacity information, if set to true.\n\nThe check can be enabled immediately when deploying a driver. In that case, provisioning new volumes with late binding will pause until the driver deployment has published some suitable CSIStorageCapacity object.\n\nAlternatively, the driver can be deployed with the field unset or false and it can be flipped later when storage capacity information has been published.\n\nThis field was immutable in Kubernetes <= 1.22 and now is mutable.',
      }),
    ),
    tokenRequests: Type.Optional(
      Type.Array(IoK8sApiStorageV1TokenRequestSchema, {
        description:
          'tokenRequests indicates the CSI driver needs pods\' service account tokens it is mounting volume for to do necessary authentication. Kubelet will pass the tokens in VolumeContext in the CSI NodePublishVolume calls. The CSI driver should parse and validate the following VolumeContext: "csi.storage.k8s.io/serviceAccount.tokens": {\n  "<audience>": {\n    "token": <token>,\n    "expirationTimestamp": <expiration timestamp in RFC3339>,\n  },\n  ...\n}\n\nNote: Audience in each TokenRequest should be different and at most one token is empty string. To receive a new token after expiry, RequiresRepublish can be used to trigger NodePublishVolume periodically.',
      }),
    ),
    volumeLifecycleModes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'volumeLifecycleModes defines what kind of volumes this CSI volume driver supports. The default if the list is empty is "Persistent", which is the usage defined by the CSI specification and implemented in Kubernetes via the usual PV/PVC mechanism.\n\nThe other mode is "Ephemeral". In this mode, volumes are defined inline inside the pod spec with CSIVolumeSource and their lifecycle is tied to the lifecycle of that pod. A driver has to be aware of this because it is only going to get a NodePublishVolume call for such a volume.\n\nFor more information about implementing this mode, see https://kubernetes-csi.github.io/docs/ephemeral-local-volumes.html A driver can support one or more of these modes and more modes may be added in the future.\n\nThis field is beta. This field is immutable.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.storage.v1.CSIDriverSpec',
    description: 'CSIDriverSpec is the specification of a CSIDriver.',
  },
)

export type IoK8sApiStorageV1CSIDriverSpec = Static<typeof IoK8sApiStorageV1CSIDriverSpecSchema>

export const IoK8sApiStorageV1CSIDriverSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: Type.Optional(
      Type.Intersect([IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema], {
        default: {},
        description:
          'metadata is the standard object metadata. metadata.Name indicates the name of the CSI driver that this object refers to; it MUST be the same name returned by the CSI GetPluginName() call for that driver. The driver name must be 63 characters or less, beginning and ending with an alphanumeric character ([a-z0-9A-Z]) with dashes (-), dots (.), and alphanumerics between. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
      }),
    ),
    spec: Type.Optional(
      Type.Intersect([IoK8sApiStorageV1CSIDriverSpecSchema], {
        default: {},
        description: 'spec represents the specification of the CSI Driver.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.storage.v1.CSIDriver',
    description:
      'CSIDriver captures information about a Container Storage Interface (CSI) volume driver deployed on the cluster. Kubernetes attach detach controller uses this object to determine whether attach is required. Kubelet uses this object to determine whether pod information needs to be passed on mount. CSIDriver objects are non-namespaced.',
  },
)

export type IoK8sApiStorageV1CSIDriver = Static<typeof IoK8sApiStorageV1CSIDriverSchema>

export const IoK8sApimachineryPkgApisMetaV1ShardInfoSchema = Type.Object(
  {
    selector: Type.Optional(
      Type.String({
        description:
          'selector is the shard selector string from the request, echoed back so clients can verify which shard they received and merge responses from multiple shards.',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.ShardInfo',
    description:
      'ShardInfo describes the shard selector that was applied to produce a list response. Its presence on a list response indicates the list is a filtered subset.',
  },
)

export type IoK8sApimachineryPkgApisMetaV1ShardInfo = Static<
  typeof IoK8sApimachineryPkgApisMetaV1ShardInfoSchema
>

export const IoK8sApimachineryPkgApisMetaV1ListMetaSchema = Type.Object(
  {
    continue: Type.Optional(
      Type.String({
        description:
          'continue may be set if the user set a limit on the number of items returned, and indicates that the server has more data available. The value is opaque and may be used to issue another request to the endpoint that served this list to retrieve the next set of available objects. Continuing a consistent list may not be possible if the server configuration has changed or more than a few minutes have passed. The resourceVersion field returned when using this continue value will be identical to the value in the first response, unless you have received this token from an error message.',
      }),
    ),
    remainingItemCount: Type.Optional(
      Type.Integer({
        description:
          'remainingItemCount is the number of subsequent items in the list which are not included in this list response. If the list request contained label or field selectors, then the number of remaining items is unknown and the field will be left unset and omitted during serialization. If the list is complete (either because it is not chunking or because this is the last chunk), then there are no more remaining items and this field will be left unset and omitted during serialization. Servers older than v1.15 do not set this field. The intended use of the remainingItemCount is *estimating* the size of a collection. Clients should not rely on the remainingItemCount to be set or to be exact.',
      }),
    ),
    resourceVersion: Type.Optional(
      Type.String({
        description:
          "String that identifies the server's internal version of this object that can be used by clients to determine when objects have changed. Value must be treated as opaque by clients and passed unmodified back to the server. Populated by the system. Read-only. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency",
      }),
    ),
    selfLink: Type.Optional(
      Type.String({
        description:
          'Deprecated: selfLink is a legacy read-only field that is no longer populated by the system.',
      }),
    ),
    shardInfo: Type.Optional(IoK8sApimachineryPkgApisMetaV1ShardInfoSchema),
  },
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.ListMeta',
    description:
      'ListMeta describes metadata that synthetic resources must have, including lists and various status objects. A resource may have only one of {ObjectMeta, ListMeta}.',
  },
)

export type IoK8sApimachineryPkgApisMetaV1ListMeta = Static<
  typeof IoK8sApimachineryPkgApisMetaV1ListMetaSchema
>

export const IoK8sApiStorageV1CSIDriverListSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: Type.Array(IoK8sApiStorageV1CSIDriverSchema, {
      description: 'items is the list of CSIDriver',
    }),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: Type.Optional(
      Type.Intersect([IoK8sApimachineryPkgApisMetaV1ListMetaSchema], {
        default: {},
        description:
          'Standard list metadata More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.storage.v1.CSIDriverList',
    description: 'CSIDriverList is a collection of CSIDriver objects.',
  },
)

export type IoK8sApiStorageV1CSIDriverList = Static<typeof IoK8sApiStorageV1CSIDriverListSchema>

export const IoK8sApiStorageV1CSINodeDriverRegistrationSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'name is the name of the CSI driver. This MUST be the same name returned by the CSI GetPluginInfo() call for that driver. This field is required.',
        default: '',
      }),
    ),
    nodeID: Type.Optional(
      Type.String({
        description:
          "nodeID is the ID of the node from the driver's point of view, as returned by the driver's NodeGetInfo call. This field is required.",
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.storage.v1.CSINodeDriverRegistration',
    description:
      'CSINodeDriverRegistration holds the node ID of a CSI driver whose topology and volume attachment limit are reported by the CSI controller.',
  },
)

export type IoK8sApiStorageV1CSINodeDriverRegistration = Static<
  typeof IoK8sApiStorageV1CSINodeDriverRegistrationSchema
>

export const IoK8sApiStorageV1VolumeNodeResourcesSchema = Type.Object(
  {
    count: Type.Optional(
      Type.Integer({
        description:
          'count indicates the maximum number of unique volumes managed by the CSI driver that can be used on a node. A volume that is both attached and mounted on a node is considered to be used once, not twice. The same rule applies for a unique volume that is shared among multiple pods on the same node. If this field is not specified, then the supported number of volumes on this node is unbounded.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.storage.v1.VolumeNodeResources',
    description: 'VolumeNodeResources is a set of resource limits for scheduling of volumes.',
  },
)

export type IoK8sApiStorageV1VolumeNodeResources = Static<
  typeof IoK8sApiStorageV1VolumeNodeResourcesSchema
>

export const IoK8sApiStorageV1CSINodeDriverSchema = Type.Object(
  {
    allocatable: Type.Optional(IoK8sApiStorageV1VolumeNodeResourcesSchema),
    name: Type.Optional(
      Type.String({
        description:
          'name represents the name of the CSI driver that this object refers to. This MUST be the same name returned by the CSI GetPluginName() call for that driver.',
        default: '',
      }),
    ),
    nodeID: Type.Optional(
      Type.String({
        description:
          'nodeID of the node from the driver point of view. This field enables Kubernetes to communicate with storage systems that do not share the same nomenclature for nodes. For example, Kubernetes may refer to a given node as "node1", but the storage system may refer to the same node as "nodeA". When Kubernetes issues a command to the storage system to attach a volume to a specific node, it can use this field to refer to the node name using the ID that the storage system will understand, e.g. "nodeA" instead of "node1". This field is required.',
        default: '',
      }),
    ),
    topologyKeys: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'topologyKeys is the list of keys supported by the driver. When a driver is initialized on a cluster, it provides a set of topology keys that it understands (e.g. "company.com/zone", "company.com/region"). When a driver is initialized on a node, it provides the same topology keys along with values. Kubelet will expose these topology keys as labels on its own node object. For a driver in spec.driverRegistrations, external-attacher adds these labels instead. When Kubernetes does topology aware provisioning, it can use this list to determine which labels it should retrieve from the node object and pass back to the driver. It is possible for different nodes to use different topology keys. This can be empty if driver does not support topology.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.storage.v1.CSINodeDriver',
    description:
      'CSINodeDriver holds information about the specification of one CSI driver installed on a node',
  },
)

export type IoK8sApiStorageV1CSINodeDriver = Static<typeof IoK8sApiStorageV1CSINodeDriverSchema>

export const IoK8sApiStorageV1CSINodeSpecSchema = Type.Object(
  {
    driverRegistrations: Type.Optional(
      Type.Array(IoK8sApiStorageV1CSINodeDriverRegistrationSchema, {
        description:
          "driverRegistrations lists CSI drivers on this node whose topology and volume attachment limit are reported by the CSI controller instead of the node. kubelet adds an entry with the node ID returned by the driver's NodeGetInfo call, and external-attacher then adds the driver to drivers using ControllerGetNodeInfo. An entry's nodeID must match the nodeID of the drivers entry with the same name, if one exists. This is an alpha field and requires enabling the CSIControllerGetNodeInfo feature gate.",
      }),
    ),
    drivers: Type.Optional(
      Type.Array(IoK8sApiStorageV1CSINodeDriverSchema, {
        description:
          'drivers is a list of information of all CSI Drivers existing on a node. If all drivers in the list are uninstalled, this can become empty. A driver in driverRegistrations may be missing from this list until external-attacher adds it.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.storage.v1.CSINodeSpec',
    description:
      'CSINodeSpec holds information about the specification of all CSI drivers installed on a node',
  },
)

export type IoK8sApiStorageV1CSINodeSpec = Static<typeof IoK8sApiStorageV1CSINodeSpecSchema>

export const IoK8sApiStorageV1StorageHealthConditionSchema = Type.Object(
  {
    accessMode: Type.Optional(
      Type.String({
        description:
          'accessMode is the access mode affected. Nil means all access modes are affected.',
      }),
    ),
    lastTransitionTime: Type.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    message: Type.Optional(
      Type.String({
        description:
          'message is a human-readable description. Maximum permitted length of a message is 1024 bytes.',
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'reason is a brief CamelCase machine-parseable reason. Maximum permitted length of a reason is 256 bytes.',
        default: '',
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'status is the health status category. Possible values are: - "StorageHealthUnknown": the driver reported an unknown health status, or a status Kubernetes does not recognize; the backend must not be considered healthy. - "StorageUnreachable": the storage backend is unreachable. - "StorageDegraded": the storage backend is functioning with reduced capability. - "StorageHealthy": the storage backend is healthy as seen from this node.\n\nAdditional values may be introduced as the CSI specification evolves. Writers that do not recognize a status may classify it as StorageHealthUnknown. Readers that do not recognize a status must use it only for health reporting and observability.',
        default: '',
      }),
    ),
    volumeMode: Type.Optional(
      Type.String({
        description: 'volumeMode is the volume mode affected. Nil means both are affected.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.storage.v1.StorageHealthCondition',
    description:
      'StorageHealthCondition represents a health condition reported by a CSI driver for its storage backend on a node.',
  },
)

export type IoK8sApiStorageV1StorageHealthCondition = Static<
  typeof IoK8sApiStorageV1StorageHealthConditionSchema
>

export const IoK8sApiStorageV1StorageHealthSchema = Type.Object(
  {
    healthConditions: Type.Optional(
      Type.Array(IoK8sApiStorageV1StorageHealthConditionSchema, {
        description:
          'healthConditions are the storage backend conditions reported by the CSI driver. At most 16 conditions may be reported. An empty list means the CSI driver either does not support storage health or has not reported it yet. If the driver supports storage health and its storage backend is healthy, the kubelet reports a StorageHealthy condition.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'name is the CSI driver name, matching CSINodeDriver.name.',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.storage.v1.StorageHealth',
    description:
      'StorageHealth contains storage backend health reported by a CSI driver on a node.',
  },
)

export type IoK8sApiStorageV1StorageHealth = Static<typeof IoK8sApiStorageV1StorageHealthSchema>

export const IoK8sApiStorageV1CSINodeStatusSchema = Type.Object(
  {
    storageHealth: Type.Optional(
      Type.Array(IoK8sApiStorageV1StorageHealthSchema, {
        description:
          'storageHealth contains backend health reports for CSI drivers registered on the node. This is an alpha field and requires enabling the CSIVolumeHealth feature gate.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.storage.v1.CSINodeStatus',
    description: 'CSINodeStatus contains health and status information for storage on a node.',
  },
)

export type IoK8sApiStorageV1CSINodeStatus = Static<typeof IoK8sApiStorageV1CSINodeStatusSchema>

export const IoK8sApiStorageV1CSINodeSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: Type.Optional(
      Type.Intersect([IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema], {
        default: {},
        description:
          'metadata is the standard object metadata. metadata.name must be the Kubernetes node name.',
      }),
    ),
    spec: Type.Optional(
      Type.Intersect([IoK8sApiStorageV1CSINodeSpecSchema], {
        default: {},
        description: 'spec is the specification of CSINode',
      }),
    ),
    status: Type.Optional(
      Type.Intersect([IoK8sApiStorageV1CSINodeStatusSchema], {
        default: {},
        description: "status contains health and status information for the node's storage.",
      }),
    ),
  },
  {
    ref: 'io.k8s.api.storage.v1.CSINode',
    description:
      "CSINode holds information about all CSI drivers installed on a node. CSI drivers do not need to create the CSINode object directly. As long as they use the node-driver-registrar sidecar container, the kubelet will automatically populate the CSINode object for the CSI driver as part of kubelet plugin registration. For a driver in spec.driverRegistrations, the kubelet only adds the registration, and external-attacher populates its spec.drivers entry. CSINode has the same name as a node. If the object is missing, it means either there are no CSI Drivers available on the node, or the Kubelet version is low enough that it doesn't create this object. CSINode has an OwnerReference that points to the corresponding node object.",
  },
)

export type IoK8sApiStorageV1CSINode = Static<typeof IoK8sApiStorageV1CSINodeSchema>

export const IoK8sApiStorageV1CSINodeListSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: Type.Array(IoK8sApiStorageV1CSINodeSchema, {
      description: 'items is the list of CSINode',
    }),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: Type.Optional(
      Type.Intersect([IoK8sApimachineryPkgApisMetaV1ListMetaSchema], {
        default: {},
        description:
          'Standard list metadata More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.storage.v1.CSINodeList',
    description: 'CSINodeList is a collection of CSINode objects.',
  },
)

export type IoK8sApiStorageV1CSINodeList = Static<typeof IoK8sApiStorageV1CSINodeListSchema>

export const IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description: 'key is the label key that the selector applies to.',
        default: '',
      }),
    ),
    operator: Type.Optional(
      Type.String({
        description:
          "operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists and DoesNotExist.",
        default: '',
      }),
    ),
    values: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'values is an array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty. This array is replaced during a strategic merge patch.',
      }),
    ),
  },
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.LabelSelectorRequirement',
    description:
      'A label selector requirement is a selector that contains values, a key, and an operator that relates the key and values.',
  },
)

export type IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirement = Static<
  typeof IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema
>

export const IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema = Type.Object(
  {
    matchExpressions: Type.Optional(
      Type.Array(IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema, {
        description:
          'matchExpressions is a list of label selector requirements. The requirements are ANDed.',
      }),
    ),
    matchLabels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels map is equivalent to an element of matchExpressions, whose key field is "key", the operator is "In", and the values array contains only "value". The requirements are ANDed.',
      }),
    ),
  },
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.LabelSelector',
    description:
      'A label selector is a label query over a set of resources. The result of matchLabels and matchExpressions are ANDed. An empty label selector matches all objects. A null label selector matches no objects.',
  },
)

export type IoK8sApimachineryPkgApisMetaV1LabelSelector = Static<
  typeof IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema
>

export const IoK8sApiStorageV1CSIStorageCapacitySchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    capacity: Type.Optional(IoK8sApimachineryPkgApiResourceQuantitySchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    maximumVolumeSize: Type.Optional(IoK8sApimachineryPkgApiResourceQuantitySchema),
    metadata: Type.Optional(
      Type.Intersect([IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema], {
        default: {},
        description:
          'metadata is the standard object metadata. The name has no particular meaning. It must be a DNS subdomain (dots allowed, 253 characters). To ensure that there are no conflicts with other CSI drivers on the cluster, the recommendation is to use csisc-<uuid>, a generated name, or a reverse-domain name which ends with the unique CSI driver name.\n\nObjects are namespaced.\n\nMore info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
      }),
    ),
    nodeTopology: Type.Optional(IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema),
    storageClassName: Type.Optional(
      Type.String({
        description:
          'storageClassName represents the name of the StorageClass that the reported capacity applies to. It must meet the same requirements as the name of a StorageClass object (non-empty, DNS subdomain). If that object no longer exists, the CSIStorageCapacity object is obsolete and should be removed by its creator. This field is immutable.',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.storage.v1.CSIStorageCapacity',
    description:
      'CSIStorageCapacity stores the result of one CSI GetCapacity call. For a given StorageClass, this describes the available capacity in a particular topology segment.  This can be used when considering where to instantiate new PersistentVolumes.\n\nFor example this can express things like: - StorageClass "standard" has "1234 GiB" available in "topology.kubernetes.io/zone=us-east1" - StorageClass "localssd" has "10 GiB" available in "kubernetes.io/hostname=knode-abc123"\n\nThe following three cases all imply that no capacity is available for a certain combination: - no object exists with suitable topology and storage class name - such an object exists, but the capacity is unset - such an object exists, but the capacity is zero\n\nThe producer of these objects can decide which approach is more suitable.\n\nThey are consumed by the kube-scheduler when a CSI driver opts into capacity-aware scheduling with CSIDriverSpec.StorageCapacity. The scheduler compares the MaximumVolumeSize against the requested size of pending volumes to filter out unsuitable nodes. If MaximumVolumeSize is unset, it falls back to a comparison against the less precise Capacity. If that is also unset, the scheduler assumes that capacity is insufficient and tries some other node.',
  },
)

export type IoK8sApiStorageV1CSIStorageCapacity = Static<
  typeof IoK8sApiStorageV1CSIStorageCapacitySchema
>

export const IoK8sApiStorageV1CSIStorageCapacityListSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: Type.Array(IoK8sApiStorageV1CSIStorageCapacitySchema, {
      description: 'items is the list of CSIStorageCapacity objects.',
    }),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: Type.Optional(
      Type.Intersect([IoK8sApimachineryPkgApisMetaV1ListMetaSchema], {
        default: {},
        description:
          'Standard list metadata More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.storage.v1.CSIStorageCapacityList',
    description: 'CSIStorageCapacityList is a collection of CSIStorageCapacity objects.',
  },
)

export type IoK8sApiStorageV1CSIStorageCapacityList = Static<
  typeof IoK8sApiStorageV1CSIStorageCapacityListSchema
>

export const IoK8sApiStorageV1StorageClassSchema = Type.Object(
  {
    allowVolumeExpansion: Type.Optional(
      Type.Boolean({
        description: 'allowVolumeExpansion shows whether the storage class allow volume expand.',
      }),
    ),
    allowedTopologies: Type.Optional(
      Type.Array(IoK8sApiCoreV1TopologySelectorTermSchema, {
        description:
          'allowedTopologies restrict the node topologies where volumes can be dynamically provisioned. Each volume plugin defines its own supported topology specifications. An empty TopologySelectorTerm list means there is no topology restriction. This field is only honored by servers that enable the VolumeScheduling feature.',
      }),
    ),
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: Type.Optional(
      Type.Intersect([IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema], {
        default: {},
        description:
          'metadata is the standard object metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
      }),
    ),
    mountOptions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'mountOptions controls the mountOptions for dynamically provisioned PersistentVolumes of this storage class. e.g. ["ro", "soft"]. Not validated - mount of the PVs will simply fail if one is invalid.',
      }),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'parameters holds the parameters for the provisioner that should create volumes of this storage class.',
      }),
    ),
    provisioner: Type.Optional(
      Type.String({
        description: 'provisioner indicates the type of the provisioner.',
        default: '',
      }),
    ),
    reclaimPolicy: Type.Optional(
      Type.String({
        description:
          'reclaimPolicy controls the reclaimPolicy for dynamically provisioned PersistentVolumes of this storage class. Defaults to Delete.',
      }),
    ),
    volumeBindingMode: Type.Optional(
      Type.String({
        description:
          'volumeBindingMode indicates how PersistentVolumeClaims should be provisioned and bound.  When unset, VolumeBindingImmediate is used. This field is only honored by servers that enable the VolumeScheduling feature.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.storage.v1.StorageClass',
    description:
      'StorageClass describes the parameters for a class of storage for which PersistentVolumes can be dynamically provisioned.\n\nStorageClasses are non-namespaced; the name of the storage class according to etcd is in ObjectMeta.Name.',
  },
)

export type IoK8sApiStorageV1StorageClass = Static<typeof IoK8sApiStorageV1StorageClassSchema>

export const IoK8sApiStorageV1StorageClassListSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: Type.Array(IoK8sApiStorageV1StorageClassSchema, {
      description: 'items is the list of StorageClasses',
    }),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: Type.Optional(
      Type.Intersect([IoK8sApimachineryPkgApisMetaV1ListMetaSchema], {
        default: {},
        description:
          'Standard list metadata More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.storage.v1.StorageClassList',
    description: 'StorageClassList is a collection of storage classes.',
  },
)

export type IoK8sApiStorageV1StorageClassList = Static<
  typeof IoK8sApiStorageV1StorageClassListSchema
>

export const IoK8sApiStorageV1VolumeAttachmentSourceSchema = Type.Object(
  {
    inlineVolumeSpec: Type.Optional(IoK8sApiCoreV1PersistentVolumeSpecSchema),
    persistentVolumeName: Type.Optional(
      Type.String({
        description: 'persistentVolumeName represents the name of the persistent volume to attach.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.storage.v1.VolumeAttachmentSource',
    description:
      'VolumeAttachmentSource represents a volume that should be attached. Right now only PersistentVolumes can be attached via external attacher, in the future we may allow also inline volumes in pods. Exactly one member can be set.',
  },
)

export type IoK8sApiStorageV1VolumeAttachmentSource = Static<
  typeof IoK8sApiStorageV1VolumeAttachmentSourceSchema
>

export const IoK8sApiStorageV1VolumeAttachmentSpecSchema = Type.Object(
  {
    attacher: Type.Optional(
      Type.String({
        description:
          'attacher indicates the name of the volume driver that MUST handle this request. This is the name returned by GetPluginName().',
        default: '',
      }),
    ),
    nodeName: Type.Optional(
      Type.String({
        description: 'nodeName represents the node that the volume should be attached to.',
        default: '',
      }),
    ),
    source: Type.Optional(
      Type.Intersect([IoK8sApiStorageV1VolumeAttachmentSourceSchema], {
        default: {},
        description: 'source represents the volume that should be attached.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.storage.v1.VolumeAttachmentSpec',
    description: 'VolumeAttachmentSpec is the specification of a VolumeAttachment request.',
  },
)

export type IoK8sApiStorageV1VolumeAttachmentSpec = Static<
  typeof IoK8sApiStorageV1VolumeAttachmentSpecSchema
>

export const IoK8sApiStorageV1VolumeErrorSchema = Type.Object(
  {
    errorCode: Type.Optional(
      Type.Integer({
        description:
          'errorCode is a numeric gRPC code representing the error encountered during Attach or Detach operations.\n\nThis field requires the MutableCSINodeAllocatableCount feature gate being enabled to be set.',
      }),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'message represents the error encountered during Attach or Detach operation. This string may be logged, so it should not contain sensitive information.',
      }),
    ),
    time: Type.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
  },
  {
    ref: 'io.k8s.api.storage.v1.VolumeError',
    description: 'VolumeError captures an error encountered during a volume operation.',
  },
)

export type IoK8sApiStorageV1VolumeError = Static<typeof IoK8sApiStorageV1VolumeErrorSchema>

export const IoK8sApiStorageV1VolumeAttachmentStatusSchema = Type.Object(
  {
    attachError: Type.Optional(IoK8sApiStorageV1VolumeErrorSchema),
    attached: Type.Optional(
      Type.Boolean({
        description:
          'attached indicates the volume is successfully attached. This field must only be set by the entity completing the attach operation, i.e. the external-attacher.',
        default: false,
      }),
    ),
    attachmentMetadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'attachmentMetadata is populated with any information returned by the attach operation, upon successful attach, that must be passed into subsequent WaitForAttach or Mount calls. This field must only be set by the entity completing the attach operation, i.e. the external-attacher.',
      }),
    ),
    detachError: Type.Optional(IoK8sApiStorageV1VolumeErrorSchema),
  },
  {
    ref: 'io.k8s.api.storage.v1.VolumeAttachmentStatus',
    description: 'VolumeAttachmentStatus is the status of a VolumeAttachment request.',
  },
)

export type IoK8sApiStorageV1VolumeAttachmentStatus = Static<
  typeof IoK8sApiStorageV1VolumeAttachmentStatusSchema
>

export const IoK8sApiStorageV1VolumeAttachmentSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: Type.Optional(
      Type.Intersect([IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema], {
        default: {},
        description:
          'metadata is the standard object metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
      }),
    ),
    spec: Type.Optional(
      Type.Intersect([IoK8sApiStorageV1VolumeAttachmentSpecSchema], {
        default: {},
        description:
          'spec represents specification of the desired attach/detach volume behavior. Populated by the Kubernetes system.',
      }),
    ),
    status: Type.Optional(
      Type.Intersect([IoK8sApiStorageV1VolumeAttachmentStatusSchema], {
        default: {},
        description:
          'status represents status of the VolumeAttachment request. Populated by the entity completing the attach or detach operation, i.e. the external-attacher.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.storage.v1.VolumeAttachment',
    description:
      'VolumeAttachment captures the intent to attach or detach the specified volume to/from the specified node.\n\nVolumeAttachment objects are non-namespaced.',
  },
)

export type IoK8sApiStorageV1VolumeAttachment = Static<
  typeof IoK8sApiStorageV1VolumeAttachmentSchema
>

export const IoK8sApiStorageV1VolumeAttachmentListSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: Type.Array(IoK8sApiStorageV1VolumeAttachmentSchema, {
      description: 'items is the list of VolumeAttachments',
    }),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: Type.Optional(
      Type.Intersect([IoK8sApimachineryPkgApisMetaV1ListMetaSchema], {
        default: {},
        description:
          'Standard list metadata More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.storage.v1.VolumeAttachmentList',
    description: 'VolumeAttachmentList is a collection of VolumeAttachment objects.',
  },
)

export type IoK8sApiStorageV1VolumeAttachmentList = Static<
  typeof IoK8sApiStorageV1VolumeAttachmentListSchema
>

export const IoK8sApiStorageV1VolumeAttributesClassSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    driverName: Type.Optional(
      Type.String({
        description: 'driverName is the name of the CSI driver This field is immutable.',
        default: '',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: Type.Optional(
      Type.Intersect([IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema], {
        default: {},
        description:
          'metadata is the standard object metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
      }),
    ),
    parameters: Type.Record(Type.String(), Type.String(), {
      description:
        'parameters hold volume attributes defined by the CSI driver. These values are opaque to the Kubernetes and are passed directly to the CSI driver. The underlying storage provider supports changing these attributes on an existing volume, however the parameters field itself is immutable. To invoke a volume update, a new VolumeAttributesClass should be created with new parameters, and the PersistentVolumeClaim should be updated to reference the new VolumeAttributesClass.\n\nThis field is required and must contain at least one key/value pair. The keys cannot be empty, and the maximum number of parameters is 512, with a cumulative max size of 256K. If the CSI driver rejects invalid parameters, the target PersistentVolumeClaim will be set to an "Infeasible" state in the modifyVolumeStatus field.',
    }),
  },
  {
    ref: 'io.k8s.api.storage.v1.VolumeAttributesClass',
    description:
      'VolumeAttributesClass represents a specification of mutable volume attributes defined by the CSI driver. The class can be specified during dynamic provisioning of PersistentVolumeClaims, and changed in the PersistentVolumeClaim spec after provisioning.',
  },
)

export type IoK8sApiStorageV1VolumeAttributesClass = Static<
  typeof IoK8sApiStorageV1VolumeAttributesClassSchema
>

export const IoK8sApiStorageV1VolumeAttributesClassListSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: Type.Array(IoK8sApiStorageV1VolumeAttributesClassSchema, {
      description: 'items is the list of VolumeAttributesClass objects.',
    }),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: Type.Optional(
      Type.Intersect([IoK8sApimachineryPkgApisMetaV1ListMetaSchema], {
        default: {},
        description:
          'Standard list metadata More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.storage.v1.VolumeAttributesClassList',
    description: 'VolumeAttributesClassList is a collection of VolumeAttributesClass objects.',
  },
)

export type IoK8sApiStorageV1VolumeAttributesClassList = Static<
  typeof IoK8sApiStorageV1VolumeAttributesClassListSchema
>

export const IoK8sApimachineryPkgApisMetaV1APIResourceSchema = Type.Object(
  {
    categories: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "categories is a list of the grouped resources this resource belongs to (e.g. 'all')",
      }),
    ),
    group: Type.Optional(
      Type.String({
        description:
          'group is the preferred group of the resource.  Empty implies the group of the containing resource list. For subresources, this may have a different value, for example: Scale".',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          "kind is the kind for the resource (e.g. 'Foo' is the kind for a resource 'foo')",
        default: '',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'name is the plural name of the resource.', default: '' }),
    ),
    namespaced: Type.Optional(
      Type.Boolean({
        description: 'namespaced indicates if a resource is namespaced or not.',
        default: false,
      }),
    ),
    shortNames: Type.Optional(
      Type.Array(Type.String(), {
        description: 'shortNames is a list of suggested short names of the resource.',
      }),
    ),
    singularName: Type.Optional(
      Type.String({
        description:
          'singularName is the singular name of the resource.  This allows clients to handle plural and singular opaquely. The singularName is more correct for reporting status on a single item and both singular and plural are allowed from the kubectl CLI interface.',
        default: '',
      }),
    ),
    storageVersionHash: Type.Optional(
      Type.String({
        description:
          'The hash value of the storage version, the version this resource is converted to when written to the data store. Value must be treated as opaque by clients. Only equality comparison on the value is valid. This is an alpha feature and may change or be removed in the future. The field is populated by the apiserver only if the StorageVersionHash feature gate is enabled. This field will remain optional even if it graduates.',
      }),
    ),
    verbs: Type.Array(Type.String(), {
      description:
        'verbs is a list of supported kube verbs (this includes get, list, watch, create, update, patch, delete, deletecollection, and proxy)',
    }),
    version: Type.Optional(
      Type.String({
        description:
          'version is the preferred version of the resource.  Empty implies the version of the containing resource list For subresources, this may have a different value, for example: v1 (while inside a v1beta1 version of the core resource\'s group)".',
      }),
    ),
  },
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.APIResource',
    description: 'APIResource specifies the name of a resource and whether it is namespaced.',
  },
)

export type IoK8sApimachineryPkgApisMetaV1APIResource = Static<
  typeof IoK8sApimachineryPkgApisMetaV1APIResourceSchema
>

export const IoK8sApimachineryPkgApisMetaV1APIResourceListSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    groupVersion: Type.Optional(
      Type.String({
        description: 'groupVersion is the group and version this APIResourceList is for.',
        default: '',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    resources: Type.Array(IoK8sApimachineryPkgApisMetaV1APIResourceSchema, {
      description: 'resources contains the name of the resources and if they are namespaced.',
    }),
  },
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.APIResourceList',
    description:
      'APIResourceList is a list of APIResource, it is used to expose the name of the resources supported in a specific group and version, and if the resource is namespaced.',
  },
)

export type IoK8sApimachineryPkgApisMetaV1APIResourceList = Static<
  typeof IoK8sApimachineryPkgApisMetaV1APIResourceListSchema
>

export const IoK8sApimachineryPkgApisMetaV1PreconditionsSchema = Type.Object(
  {
    resourceVersion: Type.Optional(
      Type.String({ description: 'Specifies the target ResourceVersion' }),
    ),
    uid: Type.Optional(Type.String({ description: 'Specifies the target UID.' })),
  },
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.Preconditions',
    description:
      'Preconditions must be fulfilled before an operation (update, delete, etc.) is carried out.',
  },
)

export type IoK8sApimachineryPkgApisMetaV1Preconditions = Static<
  typeof IoK8sApimachineryPkgApisMetaV1PreconditionsSchema
>

export const IoK8sApimachineryPkgApisMetaV1DeleteOptionsSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    dryRun: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'When present, indicates that modifications should not be persisted. An invalid or unrecognized dryRun directive will result in an error response and no further processing of the request. Valid values are: - All: all dry run stages will be processed',
      }),
    ),
    gracePeriodSeconds: Type.Optional(
      Type.Integer({
        description:
          'The duration in seconds before the object should be deleted. Value must be non-negative integer. The value zero indicates delete immediately. If this value is nil, the default grace period for the specified type will be used. Defaults to a per object value if not specified. zero means delete immediately.',
      }),
    ),
    ignoreStoreReadErrorWithClusterBreakingPotential: Type.Optional(
      Type.Boolean({
        description:
          'if set to true, it will trigger an unsafe deletion of the resource in case the normal deletion flow fails with a corrupt object error. A resource is considered corrupt if it can not be retrieved from the underlying storage successfully because of a) its data can not be transformed e.g. decryption failure, or b) it fails to decode into an object. NOTE: unsafe deletion ignores finalizer constraints, skips precondition checks, and removes the object from the storage. WARNING: This may potentially break the cluster if the workload associated with the resource being unsafe-deleted relies on normal deletion flow. Use only if you REALLY know what you are doing. The default value is false, and the user must opt in to enable it',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    orphanDependents: Type.Optional(
      Type.Boolean({
        description:
          'Deprecated: please use the PropagationPolicy, this field will be deprecated in 1.7. Should the dependent objects be orphaned. If true/false, the "orphan" finalizer will be added to/removed from the object\'s finalizers list. Either this field or PropagationPolicy may be set, but not both.',
      }),
    ),
    preconditions: Type.Optional(IoK8sApimachineryPkgApisMetaV1PreconditionsSchema),
    propagationPolicy: Type.Optional(
      Type.String({
        description:
          "Whether and how garbage collection will be performed. Either this field or OrphanDependents may be set, but not both. The default policy is decided by the existing finalizer set in the metadata.finalizers and the resource-specific default policy. Acceptable values are: 'Orphan' - orphan the dependents; 'Background' - allow the garbage collector to delete the dependents in the background; 'Foreground' - a cascading policy that deletes all dependents in the foreground.",
      }),
    ),
  },
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.DeleteOptions',
    description: 'DeleteOptions may be provided when deleting an API object.',
  },
)

export type IoK8sApimachineryPkgApisMetaV1DeleteOptions = Static<
  typeof IoK8sApimachineryPkgApisMetaV1DeleteOptionsSchema
>

export const IoK8sApimachineryPkgApisMetaV1PatchSchema = Type.Object(
  {},
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.Patch',
    description:
      'Patch is provided to give a concrete name and type to the Kubernetes PATCH request body.',
  },
)

export type IoK8sApimachineryPkgApisMetaV1Patch = Static<
  typeof IoK8sApimachineryPkgApisMetaV1PatchSchema
>

export const IoK8sApimachineryPkgApisMetaV1StatusCauseSchema = Type.Object(
  {
    field: Type.Optional(
      Type.String({
        description:
          'The field of the resource that has caused this error, as named by its JSON serialization. May include dot and postfix notation for nested attributes. Arrays are zero-indexed.  Fields may appear more than once in an array of causes due to fields having multiple errors. Optional.\n\nExamples:\n  "name" - the field "name" on the current resource\n  "items[0].name" - the field "name" on the first array entry in "items"',
      }),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A human-readable description of the cause of the error.  This field may be presented as-is to a reader.',
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'A machine-readable description of the cause of the error. If this value is empty there is no information available.',
      }),
    ),
  },
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.StatusCause',
    description:
      'StatusCause provides more information about an api.Status failure, including cases when multiple errors are encountered.',
  },
)

export type IoK8sApimachineryPkgApisMetaV1StatusCause = Static<
  typeof IoK8sApimachineryPkgApisMetaV1StatusCauseSchema
>

export const IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema = Type.Object(
  {
    causes: Type.Optional(
      Type.Array(IoK8sApimachineryPkgApisMetaV1StatusCauseSchema, {
        description:
          'The Causes array includes more details associated with the StatusReason failure. Not all StatusReasons may provide detailed causes.',
      }),
    ),
    group: Type.Optional(
      Type.String({
        description: 'The group attribute of the resource associated with the status StatusReason.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'The kind attribute of the resource associated with the status StatusReason. On some operations may differ from the requested resource Kind. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name attribute of the resource associated with the status StatusReason (when there is a single name which can be described).',
      }),
    ),
    retryAfterSeconds: Type.Optional(
      Type.Integer({
        description:
          'If specified, the time in seconds before the operation should be retried. Some errors may indicate the client must take an alternate action - for those errors this field may indicate how long to wait before taking the alternate action.',
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'UID of the resource. (when there is a single resource which can be described). More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
      }),
    ),
  },
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.StatusDetails',
    description:
      'StatusDetails is a set of additional properties that MAY be set by the server to provide additional information about a response. The Reason field of a Status object defines what attributes will be set. Clients must ignore fields that do not match the defined type of each attribute, and should assume that any attribute may be empty, invalid, or under defined.',
  },
)

export type IoK8sApimachineryPkgApisMetaV1StatusDetails = Static<
  typeof IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema
>

export const IoK8sApimachineryPkgApisMetaV1StatusSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    code: Type.Optional(
      Type.Integer({ description: 'Suggested HTTP return code for this status, 0 if not set.' }),
    ),
    details: Type.Optional(IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    message: Type.Optional(
      Type.String({ description: 'A human-readable description of the status of this operation.' }),
    ),
    metadata: Type.Optional(
      Type.Intersect([IoK8sApimachineryPkgApisMetaV1ListMetaSchema], {
        default: {},
        description:
          'Standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'A machine-readable description of why this operation is in the "Failure" status. If this value is empty there is no information available. A Reason clarifies an HTTP status code but does not override it.',
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'Status of the operation. One of: "Success" or "Failure". More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
      }),
    ),
  },
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.Status',
    description: "Status is a return value for calls that don't return other objects.",
  },
)

export type IoK8sApimachineryPkgApisMetaV1Status = Static<
  typeof IoK8sApimachineryPkgApisMetaV1StatusSchema
>

export const IoK8sApimachineryPkgRuntimeRawExtensionSchema = Type.Object(
  {},
  {
    ref: 'io.k8s.apimachinery.pkg.runtime.RawExtension',
    description:
      'RawExtension is used to hold extensions in external versions.\n\nTo use this, make a field which has RawExtension as its type in your external, versioned struct, and Object in your internal struct. You also need to register your various plugin types.\n\n// Internal package:\n\n\ttype MyAPIObject struct {\n\t\truntime.TypeMeta `json:""`\n\t\tMyPlugin runtime.Object `json:"myPlugin"`\n\t}\n\n\ttype PluginA struct {\n\t\tAOption string `json:"aOption"`\n\t}\n\n// External package:\n\n\ttype MyAPIObject struct {\n\t\truntime.TypeMeta `json:""`\n\t\tMyPlugin runtime.RawExtension `json:"myPlugin"`\n\t}\n\n\ttype PluginA struct {\n\t\tAOption string `json:"aOption"`\n\t}\n\n// On the wire, the JSON will look something like this:\n\n\t{\n\t\t"kind":"MyAPIObject",\n\t\t"apiVersion":"v1",\n\t\t"myPlugin": {\n\t\t\t"kind":"PluginA",\n\t\t\t"aOption":"foo",\n\t\t},\n\t}\n\nSo what happens? Decode first uses json or yaml to unmarshal the serialized data into your external MyAPIObject. That causes the raw JSON to be stored, but not unpacked. The next step is to copy (using pkg/conversion) into the internal struct. The runtime package\'s DefaultScheme has conversion functions installed which will unpack the JSON stored in RawExtension, turning it into the correct object type, and storing it in the Object. (TODO: In the case where the object is of an unknown type, a runtime.Unknown object will be created and stored.)',
  },
)

export type IoK8sApimachineryPkgRuntimeRawExtension = Static<
  typeof IoK8sApimachineryPkgRuntimeRawExtensionSchema
>

export const IoK8sApimachineryPkgApisMetaV1WatchEventSchema = Type.Object(
  {
    object: IoK8sApimachineryPkgRuntimeRawExtensionSchema,
    type: Type.Optional(Type.String({ default: '' })),
  },
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.WatchEvent',
    description: 'Event represents a single event to a watched resource.',
  },
)

export type IoK8sApimachineryPkgApisMetaV1WatchEvent = Static<
  typeof IoK8sApimachineryPkgApisMetaV1WatchEventSchema
>

export const BearerTokenSecurityScheme = {
  description: 'Bearer Token authentication',
  in: 'header',
  name: 'authorization',
  type: 'apiKey',
}
