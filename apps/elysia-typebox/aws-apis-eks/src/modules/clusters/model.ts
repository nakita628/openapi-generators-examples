import { t, type UnwrapSchema } from 'elysia'
import {
  BoxedBooleanSchema,
  CapacitySchema,
  ControlPlanePlacementRequestSchema,
  EncryptionConfigSchema,
  FargateProfileSelectorSchema,
  IpFamilySchema,
  LogSetupsSchema,
  NonZeroIntegerSchema,
  PercentCapacitySchema,
  StringSchema,
  StringListSchema,
  TagValueSchema,
  TaintSchema,
  ZeroCapacitySchema,
  LabelValueSchema,
  LabelsKeyListSchema,
  LabelsMapSchema,
  RequiredClaimsMapSchema,
  TaintsListSchema,
} from '../../components/schemas'

export const ClustersModel = {
  AssociateEncryptionConfigParams: t.Object({ name: t.String() }),
  AssociateEncryptionConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateEncryptionConfigBody: t.Object({
    encryptionConfig: t.Array(EncryptionConfigSchema, {
      maxItems: 1,
      description: 'The configuration you are using for encryption.',
    }),
    clientRequestToken: t.Optional(
      t.String({
        description: 'The client request token you are using with the encryption configuration.',
      }),
    ),
  }),
  AssociateIdentityProviderConfigParams: t.Object({ name: t.String() }),
  AssociateIdentityProviderConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateIdentityProviderConfigBody: t.Object({
    oidc: t.Object(
      {
        identityProviderConfigName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        issuerUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        clientId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        usernameClaim: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        usernamePrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        groupsClaim: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        groupsPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        requiredClaims: t.Optional(t.Intersect([RequiredClaimsMapSchema, t.Unknown()])),
      },
      {
        description:
          'An object representing an OpenID Connect (OIDC) configuration. Before associating an OIDC identity provider to your cluster, review the considerations in <a href="https://docs.aws.amazon.com/eks/latest/userguide/authenticate-oidc-identity-provider.html">Authenticating users for your cluster from an OpenID Connect identity provider</a> in the <i>Amazon EKS User Guide</i>.',
      },
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description:
          'The metadata to apply to the configuration to assist with categorization and organization. Each tag consists of a key and an optional value. You define both.',
      }),
    ),
    clientRequestToken: t.Optional(
      t.String({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      }),
    ),
  }),
  ListAddonsParams: t.Object({
    name: t.String({ pattern: '^[0-9A-Za-z][A-Za-z0-9\\-_]*', minLength: 1, maxLength: 100 }),
  }),
  ListAddonsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
  }),
  ListAddonsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAddonParams: t.Object({
    name: t.String({ pattern: '^[0-9A-Za-z][A-Za-z0-9\\-_]*', minLength: 1, maxLength: 100 }),
  }),
  CreateAddonHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAddonBody: t.Object({
    addonName: t.String({
      description:
        'The name of the add-on. The name must match one of the names that <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html"> <code>DescribeAddonVersions</code> </a> returns.',
    }),
    addonVersion: t.Optional(
      t.String({
        description:
          'The version of the add-on. The version must match one of the versions returned by <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html"> <code>DescribeAddonVersions</code> </a>.',
      }),
    ),
    serviceAccountRoleArn: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description:
          '<p>The Amazon Resource Name (ARN) of an existing IAM role to bind to the add-on\'s service account. The role must be assigned the IAM permissions required by the add-on. If you don\'t specify an existing IAM role, then the add-on uses the permissions assigned to the node IAM role. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html">Amazon EKS node IAM role</a> in the <i>Amazon EKS User Guide</i>.</p> <note> <p>To specify an existing IAM role, you must have an IAM OpenID Connect (OIDC) provider created for your cluster. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/enable-iam-roles-for-service-accounts.html">Enabling IAM roles for service accounts on your cluster</a> in the <i>Amazon EKS User Guide</i>.</p> </note>',
      }),
    ),
    resolveConflicts: t.Optional(
      t.UnionEnum(['OVERWRITE', 'NONE', 'PRESERVE'], {
        description:
          '<p>How to resolve field value conflicts for an Amazon EKS add-on. Conflicts are handled based on the value you choose:</p> <ul> <li> <p> <b>None</b> – If the self-managed version of the add-on is installed on your cluster, Amazon EKS doesn\'t change the value. Creation of the add-on might fail.</p> </li> <li> <p> <b>Overwrite</b> – If the self-managed version of the add-on is installed on your cluster and the Amazon EKS default value is different than the existing value, Amazon EKS changes the value to the Amazon EKS default value.</p> </li> <li> <p> <b>Preserve</b> – Not supported. You can set this value when updating an add-on though. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_UpdateAddon.html">UpdateAddon</a>.</p> </li> </ul> <p>If you don\'t currently have the self-managed version of the add-on installed on your cluster, the Amazon EKS add-on is installed. Amazon EKS sets all values to default values, regardless of the option that you specify.</p>',
        default: undefined,
      }),
    ),
    clientRequestToken: t.Optional(
      t.String({
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description:
          'The metadata to apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value. You define both.',
      }),
    ),
    configurationValues: t.Optional(
      t.String({
        description:
          'The set of configuration values for the add-on that\'s created. The values that you provide are validated against the schema in <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonConfiguration.html"> <code>DescribeAddonConfiguration</code> </a>.',
      }),
    ),
  }),
  ListClustersQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
    include: t.Optional(t.Array(t.String())),
  }),
  ListClustersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateClusterBody: t.Object({
    name: t.String({
      pattern: '^[0-9A-Za-z][A-Za-z0-9\\-_]*',
      minLength: 1,
      maxLength: 100,
      description: 'The unique name to give to your cluster.',
    }),
    version: t.Optional(
      t.String({
        description:
          "<p>The desired Kubernetes version for your cluster. If you don't specify a value here, the default version available in Amazon EKS is used.</p> <note> <p>The default version might not be the latest version available.</p> </note>",
      }),
    ),
    roleArn: t.String({
      description:
        'The Amazon Resource Name (ARN) of the IAM role that provides permissions for the Kubernetes control plane to make calls to Amazon Web Services API operations on your behalf. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service_IAM_role.html">Amazon EKS Service IAM Role</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
    }),
    resourcesVpcConfig: t.Object(
      {
        subnetIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
        securityGroupIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
        endpointPublicAccess: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
        endpointPrivateAccess: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
        publicAccessCidrs: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
      },
      {
        description:
          'An object representing the VPC configuration to use for an Amazon EKS cluster.',
      },
    ),
    kubernetesNetworkConfig: t.Optional(
      t.Object(
        {
          serviceIpv4Cidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          ipFamily: t.Optional(t.Intersect([IpFamilySchema, t.Unknown()])),
        },
        { description: 'The Kubernetes network configuration for the cluster.' },
      ),
    ),
    logging: t.Optional(
      t.Object(
        { clusterLogging: t.Optional(t.Intersect([LogSetupsSchema, t.Unknown()])) },
        {
          description:
            'An object representing the logging configuration for resources in your cluster.',
        },
      ),
    ),
    clientRequestToken: t.Optional(
      t.String({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description:
          'The metadata to apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value. You define both.',
      }),
    ),
    encryptionConfig: t.Optional(
      t.Array(EncryptionConfigSchema, {
        maxItems: 1,
        description: 'The encryption configuration for the cluster.',
      }),
    ),
    outpostConfig: t.Optional(
      t.Object(
        {
          outpostArns: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
          controlPlaneInstanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          controlPlanePlacement: t.Optional(
            t.Intersect([ControlPlanePlacementRequestSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'The configuration of your local Amazon EKS cluster on an Amazon Web Services Outpost. Before creating a cluster on an Outpost, review <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-local-cluster-create.html">Creating a local cluster on an Outpost</a> in the <i>Amazon EKS User Guide</i>. This API isn\'t available for Amazon EKS clusters on the Amazon Web Services cloud.',
        },
      ),
    ),
  }),
  ListFargateProfilesParams: t.Object({ name: t.String() }),
  ListFargateProfilesQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
  }),
  ListFargateProfilesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateFargateProfileParams: t.Object({ name: t.String() }),
  CreateFargateProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateFargateProfileBody: t.Object({
    fargateProfileName: t.String({ description: 'The name of the Fargate profile.' }),
    podExecutionRoleArn: t.String({
      description:
        'The Amazon Resource Name (ARN) of the pod execution role to use for pods that match the selectors in the Fargate profile. The pod execution role allows Fargate infrastructure to register with your cluster as a node, and it provides read access to Amazon ECR image repositories. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/pod-execution-role.html">Pod Execution Role</a> in the <i>Amazon EKS User Guide</i>.',
    }),
    subnets: t.Optional(
      t.Array(StringSchema, {
        description:
          'The IDs of subnets to launch your pods into. At this time, pods running on Fargate are not assigned public IP addresses, so only private subnets (with no direct route to an Internet Gateway) are accepted for this parameter.',
      }),
    ),
    selectors: t.Optional(
      t.Array(FargateProfileSelectorSchema, {
        description:
          'The selectors to match for pods to use this Fargate profile. Each selector must have an associated namespace. Optionally, you can also specify labels for a namespace. You may specify up to five selectors in a Fargate profile.',
      }),
    ),
    clientRequestToken: t.Optional(
      t.String({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description:
          'The metadata to apply to the Fargate profile to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Fargate profile tags do not propagate to any other resources associated with the Fargate profile, such as the pods that are scheduled with it.',
      }),
    ),
  }),
  ListNodegroupsParams: t.Object({ name: t.String() }),
  ListNodegroupsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
  }),
  ListNodegroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateNodegroupParams: t.Object({ name: t.String() }),
  CreateNodegroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateNodegroupBody: t.Object({
    nodegroupName: t.String({ description: 'The unique name to give your node group.' }),
    scalingConfig: t.Optional(
      t.Object(
        {
          minSize: t.Optional(t.Intersect([ZeroCapacitySchema, t.Unknown()])),
          maxSize: t.Optional(t.Intersect([CapacitySchema, t.Unknown()])),
          desiredSize: t.Optional(t.Intersect([ZeroCapacitySchema, t.Unknown()])),
        },
        {
          description:
            'An object representing the scaling configuration details for the Auto Scaling group that is associated with your node group. When creating a node group, you must specify all or none of the properties. When updating a node group, you can specify any or none of the properties.',
        },
      ),
    ),
    diskSize: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The root device disk size (in GiB) for your node group instances. The default disk size is 20 GiB for Linux and Bottlerocket. The default disk size is 50 GiB for Windows. If you specify <code>launchTemplate</code>, then don\'t specify <code>diskSize</code>, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
      }),
    ),
    subnets: t.Array(StringSchema, {
      description:
        'The subnets to use for the Auto Scaling group that is created for your node group. If you specify <code>launchTemplate</code>, then don\'t specify <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateNetworkInterface.html"> <code>SubnetId</code> </a> in your launch template, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
    }),
    instanceTypes: t.Optional(
      t.Array(StringSchema, {
        description:
          'Specify the instance types for a node group. If you specify a GPU instance type, make sure to also specify an applicable GPU AMI type with the <code>amiType</code> parameter. If you specify <code>launchTemplate</code>, then you can specify zero or one instance type in your launch template <i>or</i> you can specify 0-20 instance types for <code>instanceTypes</code>. If however, you specify an instance type in your launch template <i>and</i> specify any <code>instanceTypes</code>, the node group deployment will fail. If you don\'t specify an instance type in a launch template or for <code>instanceTypes</code>, then <code>t3.medium</code> is used, by default. If you specify <code>Spot</code> for <code>capacityType</code>, then we recommend specifying multiple values for <code>instanceTypes</code>. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/managed-node-groups.html#managed-node-group-capacity-types">Managed node group capacity types</a> and <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
      }),
    ),
    amiType: t.Optional(
      t.UnionEnum(
        [
          'AL2_x86_64',
          'AL2_x86_64_GPU',
          'AL2_ARM_64',
          'CUSTOM',
          'BOTTLEROCKET_ARM_64',
          'BOTTLEROCKET_x86_64',
          'BOTTLEROCKET_ARM_64_NVIDIA',
          'BOTTLEROCKET_x86_64_NVIDIA',
          'WINDOWS_CORE_2019_x86_64',
          'WINDOWS_FULL_2019_x86_64',
          'WINDOWS_CORE_2022_x86_64',
          'WINDOWS_FULL_2022_x86_64',
        ],
        {
          description:
            'The AMI type for your node group. If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>amiType</code>, or the node group deployment will fail. If your launch template uses a Windows custom AMI, then add <code>eks:kube-proxy-windows</code> to your Windows nodes <code>rolearn</code> in the <code>aws-auth</code> <code>ConfigMap</code>. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
          default: undefined,
        },
      ),
    ),
    remoteAccess: t.Optional(
      t.Object(
        {
          ec2SshKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          sourceSecurityGroups: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
        },
        {
          description:
            'An object representing the remote access configuration for the managed node group.',
        },
      ),
    ),
    nodeRole: t.String({
      description:
        'The Amazon Resource Name (ARN) of the IAM role to associate with your node group. The Amazon EKS worker node <code>kubelet</code> daemon makes calls to Amazon Web Services APIs on your behalf. Nodes receive permissions for these API calls through an IAM instance profile and associated policies. Before you can launch nodes and register them into a cluster, you must create an IAM role for those nodes to use when they are launched. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html">Amazon EKS node IAM role</a> in the <i> <i>Amazon EKS User Guide</i> </i>. If you specify <code>launchTemplate</code>, then don\'t specify <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_IamInstanceProfile.html"> <code>IamInstanceProfile</code> </a> in your launch template, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
    }),
    labels: t.Optional(
      t.Record(t.String(), LabelValueSchema, {
        description:
          'The Kubernetes labels to be applied to the nodes in the node group when they are created.',
      }),
    ),
    taints: t.Optional(
      t.Array(TaintSchema, {
        description:
          'The Kubernetes taints to be applied to the nodes in the node group. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on managed node groups</a>.',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description:
          'The metadata to apply to the node group to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Node group tags do not propagate to any other resources associated with the node group, such as the Amazon EC2 instances or subnets.',
      }),
    ),
    clientRequestToken: t.Optional(
      t.String({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      }),
    ),
    launchTemplate: t.Optional(
      t.Object(
        {
          name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        {
          description:
            '<p>An object representing a node group launch template specification. The launch template can\'t include <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateNetworkInterface.html"> <code>SubnetId</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_IamInstanceProfile.html"> <code>IamInstanceProfile</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotInstances.html"> <code>RequestSpotInstances</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_HibernationOptionsRequest.html"> <code>HibernationOptions</code> </a>, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_TerminateInstances.html"> <code>TerminateInstances</code> </a>, or the node group deployment or update will fail. For more information about launch templates, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html"> <code>CreateLaunchTemplate</code> </a> in the Amazon EC2 API Reference. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.</p> <p>You must specify either the launch template ID or the launch template name in the request, but not both.</p>',
        },
      ),
    ),
    updateConfig: t.Optional(
      t.Object(
        {
          maxUnavailable: t.Optional(t.Intersect([NonZeroIntegerSchema, t.Unknown()])),
          maxUnavailablePercentage: t.Optional(t.Intersect([PercentCapacitySchema, t.Unknown()])),
        },
        { description: 'The node group update configuration.' },
      ),
    ),
    capacityType: t.Optional(
      t.UnionEnum(['ON_DEMAND', 'SPOT'], {
        description: 'The capacity type for your node group.',
        default: undefined,
      }),
    ),
    version: t.Optional(
      t.String({
        description:
          'The Kubernetes version to use for your managed nodes. By default, the Kubernetes version of the cluster is used, and this is the only accepted specified value. If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>version</code>, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
      }),
    ),
    releaseVersion: t.Optional(
      t.String({
        description:
          '<p>The AMI version of the Amazon EKS optimized AMI to use with your node group. By default, the latest available AMI version for the node group\'s current Kubernetes version is used. For information about Linux versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-linux-ami-versions.html">Amazon EKS optimized Amazon Linux AMI versions</a> in the <i>Amazon EKS User Guide</i>. Amazon EKS managed node groups support the November 2022 and later releases of the Windows AMIs. For information about Windows versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-ami-versions-windows.html">Amazon EKS optimized Windows AMI versions</a> in the <i>Amazon EKS User Guide</i>.</p> <p>If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>releaseVersion</code>, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.</p>',
      }),
    ),
  }),
  DescribeAddonParams: t.Object({
    name: t.String({ pattern: '^[0-9A-Za-z][A-Za-z0-9\\-_]*', minLength: 1, maxLength: 100 }),
    addonName: t.String(),
  }),
  DescribeAddonHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteAddonParams: t.Object({
    name: t.String({ pattern: '^[0-9A-Za-z][A-Za-z0-9\\-_]*', minLength: 1, maxLength: 100 }),
    addonName: t.String(),
  }),
  DeleteAddonQuery: t.Object({ preserve: t.Optional(t.Boolean()) }),
  DeleteAddonHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeClusterParams: t.Object({ name: t.String() }),
  DescribeClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteClusterParams: t.Object({ name: t.String() }),
  DeleteClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeFargateProfileParams: t.Object({ name: t.String(), fargateProfileName: t.String() }),
  DescribeFargateProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteFargateProfileParams: t.Object({ name: t.String(), fargateProfileName: t.String() }),
  DeleteFargateProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeNodegroupParams: t.Object({ name: t.String(), nodegroupName: t.String() }),
  DescribeNodegroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteNodegroupParams: t.Object({ name: t.String(), nodegroupName: t.String() }),
  DeleteNodegroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeIdentityProviderConfigParams: t.Object({ name: t.String() }),
  DescribeIdentityProviderConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeIdentityProviderConfigBody: t.Object({
    identityProviderConfig: t.Object(
      {
        type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
      },
      { description: 'An object representing an identity provider configuration.' },
    ),
  }),
  DescribeUpdateParams: t.Object({ name: t.String(), updateId: t.String() }),
  DescribeUpdateQuery: t.Object({
    nodegroupName: t.Optional(t.String()),
    addonName: t.Optional(t.String()),
  }),
  DescribeUpdateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisassociateIdentityProviderConfigParams: t.Object({ name: t.String() }),
  DisassociateIdentityProviderConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisassociateIdentityProviderConfigBody: t.Object({
    identityProviderConfig: t.Object(
      {
        type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
      },
      { description: 'An object representing an identity provider configuration.' },
    ),
    clientRequestToken: t.Optional(
      t.String({
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      }),
    ),
  }),
  ListIdentityProviderConfigsParams: t.Object({ name: t.String() }),
  ListIdentityProviderConfigsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
  }),
  ListIdentityProviderConfigsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListUpdatesParams: t.Object({ name: t.String() }),
  ListUpdatesQuery: t.Object({
    nodegroupName: t.Optional(t.String()),
    addonName: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  ListUpdatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateClusterVersionParams: t.Object({ name: t.String() }),
  UpdateClusterVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateClusterVersionBody: t.Object({
    version: t.String({
      description: 'The desired Kubernetes version following a successful update.',
    }),
    clientRequestToken: t.Optional(
      t.String({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      }),
    ),
  }),
  UpdateAddonParams: t.Object({
    name: t.String({ pattern: '^[0-9A-Za-z][A-Za-z0-9\\-_]*', minLength: 1, maxLength: 100 }),
    addonName: t.String(),
  }),
  UpdateAddonHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAddonBody: t.Object({
    addonVersion: t.Optional(
      t.String({
        description:
          'The version of the add-on. The version must match one of the versions returned by <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html"> <code>DescribeAddonVersions</code> </a>.',
      }),
    ),
    serviceAccountRoleArn: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description:
          '<p>The Amazon Resource Name (ARN) of an existing IAM role to bind to the add-on\'s service account. The role must be assigned the IAM permissions required by the add-on. If you don\'t specify an existing IAM role, then the add-on uses the permissions assigned to the node IAM role. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html">Amazon EKS node IAM role</a> in the <i>Amazon EKS User Guide</i>.</p> <note> <p>To specify an existing IAM role, you must have an IAM OpenID Connect (OIDC) provider created for your cluster. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/enable-iam-roles-for-service-accounts.html">Enabling IAM roles for service accounts on your cluster</a> in the <i>Amazon EKS User Guide</i>.</p> </note>',
      }),
    ),
    resolveConflicts: t.Optional(
      t.UnionEnum(['OVERWRITE', 'NONE', 'PRESERVE'], {
        description:
          "<p>How to resolve field value conflicts for an Amazon EKS add-on if you've changed a value from the Amazon EKS default value. Conflicts are handled based on the option you choose:</p> <ul> <li> <p> <b>None</b> – Amazon EKS doesn't change the value. The update might fail.</p> </li> <li> <p> <b>Overwrite</b> – Amazon EKS overwrites the changed value back to the Amazon EKS default value.</p> </li> <li> <p> <b>Preserve</b> – Amazon EKS preserves the value. If you choose this option, we recommend that you test any field and value changes on a non-production cluster before updating the add-on on your production cluster.</p> </li> </ul>",
        default: undefined,
      }),
    ),
    clientRequestToken: t.Optional(
      t.String({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      }),
    ),
    configurationValues: t.Optional(
      t.String({
        description:
          'The set of configuration values for the add-on that\'s created. The values that you provide are validated against the schema in <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonConfiguration.html">DescribeAddonConfiguration</a>.',
      }),
    ),
  }),
  UpdateClusterConfigParams: t.Object({ name: t.String() }),
  UpdateClusterConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateClusterConfigBody: t.Object({
    resourcesVpcConfig: t.Optional(
      t.Object(
        {
          subnetIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
          securityGroupIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
          endpointPublicAccess: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
          endpointPrivateAccess: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
          publicAccessCidrs: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
        },
        {
          description:
            'An object representing the VPC configuration to use for an Amazon EKS cluster.',
        },
      ),
    ),
    logging: t.Optional(
      t.Object(
        { clusterLogging: t.Optional(t.Intersect([LogSetupsSchema, t.Unknown()])) },
        {
          description:
            'An object representing the logging configuration for resources in your cluster.',
        },
      ),
    ),
    clientRequestToken: t.Optional(
      t.String({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      }),
    ),
  }),
  UpdateNodegroupConfigParams: t.Object({ name: t.String(), nodegroupName: t.String() }),
  UpdateNodegroupConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateNodegroupConfigBody: t.Object({
    labels: t.Optional(
      t.Object(
        {
          addOrUpdateLabels: t.Optional(t.Intersect([LabelsMapSchema, t.Unknown()])),
          removeLabels: t.Optional(t.Intersect([LabelsKeyListSchema, t.Unknown()])),
        },
        {
          description: 'An object representing a Kubernetes label change for a managed node group.',
        },
      ),
    ),
    taints: t.Optional(
      t.Object(
        {
          addOrUpdateTaints: t.Optional(t.Intersect([TaintsListSchema, t.Unknown()])),
          removeTaints: t.Optional(t.Intersect([TaintsListSchema, t.Unknown()])),
        },
        {
          description:
            'An object representing the details of an update to a taints payload. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on managed node groups</a>.',
        },
      ),
    ),
    scalingConfig: t.Optional(
      t.Object(
        {
          minSize: t.Optional(t.Intersect([ZeroCapacitySchema, t.Unknown()])),
          maxSize: t.Optional(t.Intersect([CapacitySchema, t.Unknown()])),
          desiredSize: t.Optional(t.Intersect([ZeroCapacitySchema, t.Unknown()])),
        },
        {
          description:
            'An object representing the scaling configuration details for the Auto Scaling group that is associated with your node group. When creating a node group, you must specify all or none of the properties. When updating a node group, you can specify any or none of the properties.',
        },
      ),
    ),
    updateConfig: t.Optional(
      t.Object(
        {
          maxUnavailable: t.Optional(t.Intersect([NonZeroIntegerSchema, t.Unknown()])),
          maxUnavailablePercentage: t.Optional(t.Intersect([PercentCapacitySchema, t.Unknown()])),
        },
        { description: 'The node group update configuration.' },
      ),
    ),
    clientRequestToken: t.Optional(
      t.String({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      }),
    ),
  }),
  UpdateNodegroupVersionParams: t.Object({ name: t.String(), nodegroupName: t.String() }),
  UpdateNodegroupVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateNodegroupVersionBody: t.Object({
    version: t.Optional(
      t.String({
        description:
          'The Kubernetes version to update to. If no version is specified, then the Kubernetes version of the node group does not change. You can specify the Kubernetes version of the cluster to update the node group to the latest AMI version of the cluster\'s Kubernetes version. If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>version</code>, or the node group update will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
      }),
    ),
    releaseVersion: t.Optional(
      t.String({
        description:
          '<p>The AMI version of the Amazon EKS optimized AMI to use for the update. By default, the latest available AMI version for the node group\'s Kubernetes version is used. For information about Linux versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-linux-ami-versions.html">Amazon EKS optimized Amazon Linux AMI versions</a> in the <i>Amazon EKS User Guide</i>. Amazon EKS managed node groups support the November 2022 and later releases of the Windows AMIs. For information about Windows versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-ami-versions-windows.html">Amazon EKS optimized Windows AMI versions</a> in the <i>Amazon EKS User Guide</i>.</p> <p>If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>releaseVersion</code>, or the node group update will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.</p>',
      }),
    ),
    launchTemplate: t.Optional(
      t.Object(
        {
          name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        {
          description:
            '<p>An object representing a node group launch template specification. The launch template can\'t include <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateNetworkInterface.html"> <code>SubnetId</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_IamInstanceProfile.html"> <code>IamInstanceProfile</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotInstances.html"> <code>RequestSpotInstances</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_HibernationOptionsRequest.html"> <code>HibernationOptions</code> </a>, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_TerminateInstances.html"> <code>TerminateInstances</code> </a>, or the node group deployment or update will fail. For more information about launch templates, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html"> <code>CreateLaunchTemplate</code> </a> in the Amazon EC2 API Reference. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.</p> <p>You must specify either the launch template ID or the launch template name in the request, but not both.</p>',
        },
      ),
    ),
    force: t.Optional(
      t.Boolean({
        description:
          "Force the update if the existing node group's pods are unable to be drained due to a pod disruption budget issue. If an update fails because pods could not be drained, you can force the update after it fails to terminate the old node whether or not any pods are running on the node.",
      }),
    ),
    clientRequestToken: t.Optional(
      t.String({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      }),
    ),
  }),
} as const

export type ClustersModel = {
  [k in keyof typeof ClustersModel]: UnwrapSchema<(typeof ClustersModel)[k]>
}
