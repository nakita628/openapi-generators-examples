import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  EncryptionConfigSchema,
  StringSchema,
  RequiredClaimsMapSchema,
  TagValueSchema,
  StringListSchema,
  BoxedBooleanSchema,
  IpFamilySchema,
  LogSetupsSchema,
  ControlPlanePlacementRequestSchema,
  FargateProfileSelectorSchema,
  ZeroCapacitySchema,
  CapacitySchema,
  LabelValueSchema,
  TaintSchema,
  NonZeroIntegerSchema,
  PercentCapacitySchema,
  LabelsMapSchema,
  LabelsKeyListSchema,
  TaintsListSchema,
} from '../components'

export const clustersHandler = new Hono()
  .post(
    '/clusters/:name/encryption-config/associate',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        encryptionConfig: z
          .array(EncryptionConfigSchema)
          .max(1)
          .meta({ description: 'The configuration you are using for encryption.' }),
        clientRequestToken: z
          .string()
          .meta({
            description:
              'The client request token you are using with the encryption configuration.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:name/identity-provider-configs/associate',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        oidc: z
          .object({
            identityProviderConfigName: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The name of the OIDC provider configuration.' }),
              )
              .exactOptional(),
            issuerUrl: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The URL of the OpenID identity provider that allows the API server to discover public signing keys for verifying tokens. The URL must begin with <code>https://</code> and should correspond to the <code>iss</code> claim in the provider's OIDC ID tokens. Per the OIDC standard, path components are allowed but query parameters are not. Typically the URL consists of only a hostname, like <code>https://server.example.org</code> or <code>https://example.com</code>. This URL should point to the level below <code>.well-known/openid-configuration</code> and must be publicly accessible over the internet.",
                  }),
              )
              .exactOptional(),
            clientId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'This is also known as <i>audience</i>. The ID for the client application that makes authentication requests to the OpenID identity provider.',
                  }),
              )
              .exactOptional(),
            usernameClaim: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The JSON Web Token (JWT) claim to use as the username. The default is <code>sub</code>, which is expected to be a unique identifier of the end user. You can choose other claims, such as <code>email</code> or <code>name</code>, depending on the OpenID identity provider. Claims other than <code>email</code> are prefixed with the issuer URL to prevent naming clashes with other plug-ins.',
                  }),
              )
              .exactOptional(),
            usernamePrefix: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The prefix that is prepended to username claims to prevent clashes with existing names. If you do not provide this field, and <code>username</code> is a value other than <code>email</code>, the prefix defaults to <code>issuerurl#</code>. You can use the value <code>-</code> to disable all prefixing.',
                  }),
              )
              .exactOptional(),
            groupsClaim: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description: 'The JWT claim that the provider uses to return your groups.',
                  }),
              )
              .exactOptional(),
            groupsPrefix: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The prefix that is prepended to group claims to prevent clashes with existing names (such as <code>system:</code> groups). For example, the value<code> oidc:</code> will create group names like <code>oidc:engineering</code> and <code>oidc:infra</code>.',
                  }),
              )
              .exactOptional(),
            requiredClaims: z
              .intersection(
                RequiredClaimsMapSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The key value pairs that describe required claims in the identity token. If set, each claim is verified to be present in the token with a matching value. For the maximum number of claims that you can require, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service-quotas.html">Amazon EKS service quotas</a> in the <i>Amazon EKS User Guide</i>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An object representing an OpenID Connect (OIDC) configuration. Before associating an OIDC identity provider to your cluster, review the considerations in <a href="https://docs.aws.amazon.com/eks/latest/userguide/authenticate-oidc-identity-provider.html">Authenticating users for your cluster from an OpenID Connect identity provider</a> in the <i>Amazon EKS User Guide</i>.',
          }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The metadata to apply to the configuration to assist with categorization and organization. Each tag consists of a key and an optional value. You define both.',
          })
          .exactOptional(),
        clientRequestToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:name/addons',
    sValidator(
      'param',
      z.object({
        name: z
          .string()
          .regex(/^[0-9A-Za-z][A-Za-z0-9\-_]*/)
          .min(1)
          .max(100),
      }),
    ),
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:name/addons',
    sValidator(
      'param',
      z.object({
        name: z
          .string()
          .regex(/^[0-9A-Za-z][A-Za-z0-9\-_]*/)
          .min(1)
          .max(100),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        addonName: z
          .string()
          .meta({
            description:
              'The name of the add-on. The name must match one of the names that <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html"> <code>DescribeAddonVersions</code> </a> returns.',
          }),
        addonVersion: z
          .string()
          .meta({
            description:
              'The version of the add-on. The version must match one of the versions returned by <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html"> <code>DescribeAddonVersions</code> </a>.',
          })
          .exactOptional(),
        serviceAccountRoleArn: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of an existing IAM role to bind to the add-on\'s service account. The role must be assigned the IAM permissions required by the add-on. If you don\'t specify an existing IAM role, then the add-on uses the permissions assigned to the node IAM role. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html">Amazon EKS node IAM role</a> in the <i>Amazon EKS User Guide</i>.</p> <note> <p>To specify an existing IAM role, you must have an IAM OpenID Connect (OIDC) provider created for your cluster. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/enable-iam-roles-for-service-accounts.html">Enabling IAM roles for service accounts on your cluster</a> in the <i>Amazon EKS User Guide</i>.</p> </note>',
          })
          .exactOptional(),
        resolveConflicts: z
          .enum(['OVERWRITE', 'NONE', 'PRESERVE'])
          .meta({
            description:
              '<p>How to resolve field value conflicts for an Amazon EKS add-on. Conflicts are handled based on the value you choose:</p> <ul> <li> <p> <b>None</b> – If the self-managed version of the add-on is installed on your cluster, Amazon EKS doesn\'t change the value. Creation of the add-on might fail.</p> </li> <li> <p> <b>Overwrite</b> – If the self-managed version of the add-on is installed on your cluster and the Amazon EKS default value is different than the existing value, Amazon EKS changes the value to the Amazon EKS default value.</p> </li> <li> <p> <b>Preserve</b> – Not supported. You can set this value when updating an add-on though. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_UpdateAddon.html">UpdateAddon</a>.</p> </li> </ul> <p>If you don\'t currently have the self-managed version of the add-on installed on your cluster, the Amazon EKS add-on is installed. Amazon EKS sets all values to default values, regardless of the option that you specify.</p>',
          })
          .exactOptional(),
        clientRequestToken: z
          .string()
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The metadata to apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value. You define both.',
          })
          .exactOptional(),
        configurationValues: z
          .string()
          .meta({
            description:
              'The set of configuration values for the add-on that\'s created. The values that you provide are validated against the schema in <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonConfiguration.html"> <code>DescribeAddonConfiguration</code> </a>.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters',
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .regex(/^[0-9A-Za-z][A-Za-z0-9\-_]*/)
          .min(1)
          .max(100)
          .meta({ description: 'The unique name to give to your cluster.' }),
        version: z
          .string()
          .meta({
            description:
              "<p>The desired Kubernetes version for your cluster. If you don't specify a value here, the default version available in Amazon EKS is used.</p> <note> <p>The default version might not be the latest version available.</p> </note>",
          })
          .exactOptional(),
        roleArn: z
          .string()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM role that provides permissions for the Kubernetes control plane to make calls to Amazon Web Services API operations on your behalf. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service_IAM_role.html">Amazon EKS Service IAM Role</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
          }),
        resourcesVpcConfig: z
          .object({
            subnetIds: z
              .intersection(
                StringListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specify subnets for your Amazon EKS nodes. Amazon EKS creates cross-account elastic network interfaces in these subnets to allow communication between your nodes and the Kubernetes control plane.',
                  }),
              )
              .exactOptional(),
            securityGroupIds: z
              .intersection(
                StringListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specify one or more security groups for the cross-account elastic network interfaces that Amazon EKS creates to use that allow communication between your nodes and the Kubernetes control plane. If you don\'t specify any security groups, then familiarize yourself with the difference between Amazon EKS defaults for clusters deployed with Kubernetes. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/sec-group-reqs.html">Amazon EKS security group considerations</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
                  }),
              )
              .exactOptional(),
            endpointPublicAccess: z
              .intersection(
                BoxedBooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Set this value to <code>false</code> to disable public access to your cluster\'s Kubernetes API server endpoint. If you disable public access, your cluster\'s Kubernetes API server can only receive requests from within the cluster VPC. The default value for this parameter is <code>true</code>, which enables public access for your Kubernetes API server. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
                  }),
              )
              .exactOptional(),
            endpointPrivateAccess: z
              .intersection(
                BoxedBooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Set this value to <code>true</code> to enable private access for your cluster\'s Kubernetes API server endpoint. If you enable private access, Kubernetes API requests from within your cluster\'s VPC use the private VPC endpoint. The default value for this parameter is <code>false</code>, which disables private access for your Kubernetes API server. If you disable private access and you have nodes or Fargate pods in the cluster, then ensure that <code>publicAccessCidrs</code> includes the necessary CIDR blocks for communication with the nodes or Fargate pods. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
                  }),
              )
              .exactOptional(),
            publicAccessCidrs: z
              .intersection(
                StringListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The CIDR blocks that are allowed access to your cluster\'s public Kubernetes API server endpoint. Communication to the endpoint from addresses outside of the CIDR blocks that you specify is denied. The default value is <code>0.0.0.0/0</code>. If you\'ve disabled private endpoint access and you have nodes or Fargate pods in the cluster, then ensure that you specify the necessary CIDR blocks. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An object representing the VPC configuration to use for an Amazon EKS cluster.',
          }),
        kubernetesNetworkConfig: z
          .object({
            serviceIpv4Cidr: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>Don't specify a value if you select <code>ipv6</code> for <b>ipFamily</b>. The CIDR block to assign Kubernetes service IP addresses from. If you don't specify a block, Kubernetes assigns addresses from either the <code>10.100.0.0/16</code> or <code>172.20.0.0/16</code> CIDR blocks. We recommend that you specify a block that does not overlap with resources in other networks that are peered or connected to your VPC. The block must meet the following requirements:</p> <ul> <li> <p>Within one of the following private IP address blocks: <code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, or <code>192.168.0.0/16</code>.</p> </li> <li> <p>Doesn't overlap with any CIDR block assigned to the VPC that you selected for VPC.</p> </li> <li> <p>Between /24 and /12.</p> </li> </ul> <important> <p>You can only specify a custom CIDR block when you create a cluster and can't change this value once the cluster is created.</p> </important>",
                  }),
              )
              .exactOptional(),
            ipFamily: z
              .intersection(
                IpFamilySchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>Specify which IP family is used to assign Kubernetes pod and service IP addresses. If you don't specify a value, <code>ipv4</code> is used by default. You can only specify an IP family when you create a cluster and can't change this value once the cluster is created. If you specify <code>ipv6</code>, the VPC and subnets that you specify for cluster creation must have both <code>IPv4</code> and <code>IPv6</code> CIDR blocks assigned to them. You can't specify <code>ipv6</code> for clusters in China Regions.</p> <p>You can only specify <code>ipv6</code> for <code>1.21</code> and later clusters that use version <code>1.10.1</code> or later of the Amazon VPC CNI add-on. If you specify <code>ipv6</code>, then ensure that your VPC meets the requirements listed in the considerations listed in <a href=\"https://docs.aws.amazon.com/eks/latest/userguide/cni-ipv6.html\">Assigning IPv6 addresses to pods and services</a> in the Amazon EKS User Guide. Kubernetes assigns services <code>IPv6</code> addresses from the unique local address range <code>(fc00::/7)</code>. You can't specify a custom <code>IPv6</code> CIDR block. Pod addresses are assigned from the subnet's <code>IPv6</code> CIDR.</p>",
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The Kubernetes network configuration for the cluster.' })
          .exactOptional(),
        logging: z
          .object({
            clusterLogging: z
              .intersection(
                LogSetupsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The cluster control plane logging configuration for your cluster.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An object representing the logging configuration for resources in your cluster.',
          })
          .exactOptional(),
        clientRequestToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The metadata to apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value. You define both.',
          })
          .exactOptional(),
        encryptionConfig: z
          .array(EncryptionConfigSchema)
          .max(1)
          .meta({ description: 'The encryption configuration for the cluster.' })
          .exactOptional(),
        outpostConfig: z
          .object({
            outpostArns: z
              .intersection(
                StringListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The ARN of the Outpost that you want to use for your local Amazon EKS cluster on Outposts. Only a single Outpost ARN is supported.',
                  }),
              )
              .exactOptional(),
            controlPlaneInstanceType: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The Amazon EC2 instance type that you want to use for your local Amazon EKS cluster on Outposts. Choose an instance type based on the number of nodes that your cluster will have. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity considerations</a> in the <i>Amazon EKS User Guide</i>.</p> <p>The instance type that you specify is used for all Kubernetes control plane instances. The instance type can\'t be changed after cluster creation. The control plane is not automatically scaled by Amazon EKS.</p> <p> </p>',
                  }),
              )
              .exactOptional(),
            controlPlanePlacement: z
              .intersection(
                ControlPlanePlacementRequestSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An object representing the placement configuration for all the control plane instances of your local Amazon EKS cluster on an Amazon Web Services Outpost. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity considerations</a> in the <i>Amazon EKS User Guide</i>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The configuration of your local Amazon EKS cluster on an Amazon Web Services Outpost. Before creating a cluster on an Outpost, review <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-local-cluster-create.html">Creating a local cluster on an Outpost</a> in the <i>Amazon EKS User Guide</i>. This API isn\'t available for Amazon EKS clusters on the Amazon Web Services cloud.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:name/fargate-profiles',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:name/fargate-profiles',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        fargateProfileName: z.string().meta({ description: 'The name of the Fargate profile.' }),
        podExecutionRoleArn: z
          .string()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the pod execution role to use for pods that match the selectors in the Fargate profile. The pod execution role allows Fargate infrastructure to register with your cluster as a node, and it provides read access to Amazon ECR image repositories. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/pod-execution-role.html">Pod Execution Role</a> in the <i>Amazon EKS User Guide</i>.',
          }),
        subnets: z
          .array(StringSchema)
          .meta({
            description:
              'The IDs of subnets to launch your pods into. At this time, pods running on Fargate are not assigned public IP addresses, so only private subnets (with no direct route to an Internet Gateway) are accepted for this parameter.',
          })
          .exactOptional(),
        selectors: z
          .array(FargateProfileSelectorSchema)
          .meta({
            description:
              'The selectors to match for pods to use this Fargate profile. Each selector must have an associated namespace. Optionally, you can also specify labels for a namespace. You may specify up to five selectors in a Fargate profile.',
          })
          .exactOptional(),
        clientRequestToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The metadata to apply to the Fargate profile to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Fargate profile tags do not propagate to any other resources associated with the Fargate profile, such as the pods that are scheduled with it.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:name/node-groups',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:name/node-groups',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        nodegroupName: z.string().meta({ description: 'The unique name to give your node group.' }),
        scalingConfig: z
          .object({
            minSize: z
              .intersection(
                ZeroCapacitySchema,
                z
                  .any()
                  .meta({
                    description:
                      'The minimum number of nodes that the managed node group can scale in to.',
                  }),
              )
              .exactOptional(),
            maxSize: z
              .intersection(
                CapacitySchema,
                z
                  .any()
                  .meta({
                    description:
                      'The maximum number of nodes that the managed node group can scale out to. For information about the maximum number that you can specify, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service-quotas.html">Amazon EKS service quotas</a> in the <i>Amazon EKS User Guide</i>.',
                  }),
              )
              .exactOptional(),
            desiredSize: z
              .intersection(
                ZeroCapacitySchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>The current number of nodes that the managed node group should maintain.</p> <important> <p>If you use Cluster Autoscaler, you shouldn't change the desiredSize value directly, as this can cause the Cluster Autoscaler to suddenly scale up or scale down.</p> </important> <p>Whenever this parameter changes, the number of worker nodes in the node group is updated to the specified size. If this parameter is given a value that is smaller than the current number of running worker nodes, the necessary number of worker nodes are terminated to match the given value. When using CloudFormation, no action occurs if you remove this parameter from your CFN template.</p> <p>This parameter can be different from minSize in some cases, such as when starting with extra hosts for testing. This parameter can also be different when you want to start with an estimated number of needed hosts, but let Cluster Autoscaler reduce the number if there are too many. When Cluster Autoscaler is used, the desiredSize parameter is altered by Cluster Autoscaler (but can be out-of-date for short periods of time). Cluster Autoscaler doesn't scale a managed node group lower than minSize or higher than maxSize.</p>",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An object representing the scaling configuration details for the Auto Scaling group that is associated with your node group. When creating a node group, you must specify all or none of the properties. When updating a node group, you can specify any or none of the properties.',
          })
          .exactOptional(),
        diskSize: z
          .int()
          .meta({
            description:
              'The root device disk size (in GiB) for your node group instances. The default disk size is 20 GiB for Linux and Bottlerocket. The default disk size is 50 GiB for Windows. If you specify <code>launchTemplate</code>, then don\'t specify <code>diskSize</code>, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
          })
          .exactOptional(),
        subnets: z
          .array(StringSchema)
          .meta({
            description:
              'The subnets to use for the Auto Scaling group that is created for your node group. If you specify <code>launchTemplate</code>, then don\'t specify <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateNetworkInterface.html"> <code>SubnetId</code> </a> in your launch template, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
          }),
        instanceTypes: z
          .array(StringSchema)
          .meta({
            description:
              'Specify the instance types for a node group. If you specify a GPU instance type, make sure to also specify an applicable GPU AMI type with the <code>amiType</code> parameter. If you specify <code>launchTemplate</code>, then you can specify zero or one instance type in your launch template <i>or</i> you can specify 0-20 instance types for <code>instanceTypes</code>. If however, you specify an instance type in your launch template <i>and</i> specify any <code>instanceTypes</code>, the node group deployment will fail. If you don\'t specify an instance type in a launch template or for <code>instanceTypes</code>, then <code>t3.medium</code> is used, by default. If you specify <code>Spot</code> for <code>capacityType</code>, then we recommend specifying multiple values for <code>instanceTypes</code>. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/managed-node-groups.html#managed-node-group-capacity-types">Managed node group capacity types</a> and <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
          })
          .exactOptional(),
        amiType: z
          .enum([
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
          ])
          .meta({
            description:
              'The AMI type for your node group. If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>amiType</code>, or the node group deployment will fail. If your launch template uses a Windows custom AMI, then add <code>eks:kube-proxy-windows</code> to your Windows nodes <code>rolearn</code> in the <code>aws-auth</code> <code>ConfigMap</code>. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
          })
          .exactOptional(),
        remoteAccess: z
          .object({
            ec2SshKey: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon EC2 SSH key name that provides access for SSH communication with the nodes in the managed node group. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html">Amazon EC2 key pairs and Linux instances</a> in the <i>Amazon Elastic Compute Cloud User Guide for Linux Instances</i>. For Windows, an Amazon EC2 SSH key is used to obtain the RDP password. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/ec2-key-pairs.html">Amazon EC2 key pairs and Windows instances</a> in the <i>Amazon Elastic Compute Cloud User Guide for Windows Instances</i>.',
                  }),
              )
              .exactOptional(),
            sourceSecurityGroups: z
              .intersection(
                StringListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The security group IDs that are allowed SSH access (port 22) to the nodes. For Windows, the port is 3389. If you specify an Amazon EC2 SSH key but don\'t specify a source security group when you create a managed node group, then the port on the nodes is opened to the internet (<code>0.0.0.0/0</code>). For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_SecurityGroups.html">Security Groups for Your VPC</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An object representing the remote access configuration for the managed node group.',
          })
          .exactOptional(),
        nodeRole: z
          .string()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM role to associate with your node group. The Amazon EKS worker node <code>kubelet</code> daemon makes calls to Amazon Web Services APIs on your behalf. Nodes receive permissions for these API calls through an IAM instance profile and associated policies. Before you can launch nodes and register them into a cluster, you must create an IAM role for those nodes to use when they are launched. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html">Amazon EKS node IAM role</a> in the <i> <i>Amazon EKS User Guide</i> </i>. If you specify <code>launchTemplate</code>, then don\'t specify <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_IamInstanceProfile.html"> <code>IamInstanceProfile</code> </a> in your launch template, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
          }),
        labels: z
          .record(z.string(), LabelValueSchema)
          .meta({
            description:
              'The Kubernetes labels to be applied to the nodes in the node group when they are created.',
          })
          .exactOptional(),
        taints: z
          .array(TaintSchema)
          .meta({
            description:
              'The Kubernetes taints to be applied to the nodes in the node group. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on managed node groups</a>.',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The metadata to apply to the node group to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Node group tags do not propagate to any other resources associated with the node group, such as the Amazon EC2 instances or subnets.',
          })
          .exactOptional(),
        clientRequestToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          })
          .exactOptional(),
        launchTemplate: z
          .object({
            name: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The name of the launch template.</p> <p>You must specify either the launch template name or the launch template ID in the request, but not both.</p>',
                  }),
              )
              .exactOptional(),
            version: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The version number of the launch template to use. If no version is specified, then the template's default version is used.",
                  }),
              )
              .exactOptional(),
            id: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The ID of the launch template.</p> <p>You must specify either the launch template ID or the launch template name in the request, but not both.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>An object representing a node group launch template specification. The launch template can\'t include <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateNetworkInterface.html"> <code>SubnetId</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_IamInstanceProfile.html"> <code>IamInstanceProfile</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotInstances.html"> <code>RequestSpotInstances</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_HibernationOptionsRequest.html"> <code>HibernationOptions</code> </a>, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_TerminateInstances.html"> <code>TerminateInstances</code> </a>, or the node group deployment or update will fail. For more information about launch templates, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html"> <code>CreateLaunchTemplate</code> </a> in the Amazon EC2 API Reference. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.</p> <p>You must specify either the launch template ID or the launch template name in the request, but not both.</p>',
          })
          .exactOptional(),
        updateConfig: z
          .object({
            maxUnavailable: z
              .intersection(
                NonZeroIntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The maximum number of nodes unavailable at once during a version update. Nodes will be updated in parallel. This value or <code>maxUnavailablePercentage</code> is required to have a value.The maximum number is 100.',
                  }),
              )
              .exactOptional(),
            maxUnavailablePercentage: z
              .intersection(
                PercentCapacitySchema,
                z
                  .any()
                  .meta({
                    description:
                      'The maximum percentage of nodes unavailable during a version update. This percentage of nodes will be updated in parallel, up to 100 nodes at once. This value or <code>maxUnavailable</code> is required to have a value.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The node group update configuration.' })
          .exactOptional(),
        capacityType: z
          .enum(['ON_DEMAND', 'SPOT'])
          .meta({ description: 'The capacity type for your node group.' })
          .exactOptional(),
        version: z
          .string()
          .meta({
            description:
              'The Kubernetes version to use for your managed nodes. By default, the Kubernetes version of the cluster is used, and this is the only accepted specified value. If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>version</code>, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
          })
          .exactOptional(),
        releaseVersion: z
          .string()
          .meta({
            description:
              '<p>The AMI version of the Amazon EKS optimized AMI to use with your node group. By default, the latest available AMI version for the node group\'s current Kubernetes version is used. For information about Linux versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-linux-ami-versions.html">Amazon EKS optimized Amazon Linux AMI versions</a> in the <i>Amazon EKS User Guide</i>. Amazon EKS managed node groups support the November 2022 and later releases of the Windows AMIs. For information about Windows versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-ami-versions-windows.html">Amazon EKS optimized Windows AMI versions</a> in the <i>Amazon EKS User Guide</i>.</p> <p>If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>releaseVersion</code>, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.</p>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:name/addons/:addonName',
    sValidator(
      'param',
      z.object({
        name: z
          .string()
          .regex(/^[0-9A-Za-z][A-Za-z0-9\-_]*/)
          .min(1)
          .max(100),
        addonName: z.string(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:name/addons/:addonName',
    sValidator(
      'param',
      z.object({
        name: z
          .string()
          .regex(/^[0-9A-Za-z][A-Za-z0-9\-_]*/)
          .min(1)
          .max(100),
        addonName: z.string(),
      }),
    ),
    sValidator('query', z.object({ preserve: z.stringbool().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:name/fargate-profiles/:fargateProfileName',
    sValidator('param', z.object({ name: z.string(), fargateProfileName: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:name/fargate-profiles/:fargateProfileName',
    sValidator('param', z.object({ name: z.string(), fargateProfileName: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:name/node-groups/:nodegroupName',
    sValidator('param', z.object({ name: z.string(), nodegroupName: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clusters/:name/node-groups/:nodegroupName',
    sValidator('param', z.object({ name: z.string(), nodegroupName: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:name/identity-provider-configs/describe',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        identityProviderConfig: z
          .object({
            type: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The type of the identity provider configuration. The only type available is <code>oidc</code>.',
                  }),
              )
              .exactOptional(),
            name: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The name of the identity provider configuration.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'An object representing an identity provider configuration.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:name/updates/:updateId',
    sValidator('param', z.object({ name: z.string(), updateId: z.string() })),
    sValidator(
      'query',
      z.object({
        nodegroupName: z.string().exactOptional(),
        addonName: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:name/identity-provider-configs/disassociate',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        identityProviderConfig: z
          .object({
            type: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The type of the identity provider configuration. The only type available is <code>oidc</code>.',
                  }),
              )
              .exactOptional(),
            name: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The name of the identity provider configuration.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'An object representing an identity provider configuration.' }),
        clientRequestToken: z
          .string()
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:name/identity-provider-configs',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clusters/:name/updates',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        nodegroupName: z.string().exactOptional(),
        addonName: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:name/updates',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        version: z
          .string()
          .meta({ description: 'The desired Kubernetes version following a successful update.' }),
        clientRequestToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:name/addons/:addonName/update',
    sValidator(
      'param',
      z.object({
        name: z
          .string()
          .regex(/^[0-9A-Za-z][A-Za-z0-9\-_]*/)
          .min(1)
          .max(100),
        addonName: z.string(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        addonVersion: z
          .string()
          .meta({
            description:
              'The version of the add-on. The version must match one of the versions returned by <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html"> <code>DescribeAddonVersions</code> </a>.',
          })
          .exactOptional(),
        serviceAccountRoleArn: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of an existing IAM role to bind to the add-on\'s service account. The role must be assigned the IAM permissions required by the add-on. If you don\'t specify an existing IAM role, then the add-on uses the permissions assigned to the node IAM role. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html">Amazon EKS node IAM role</a> in the <i>Amazon EKS User Guide</i>.</p> <note> <p>To specify an existing IAM role, you must have an IAM OpenID Connect (OIDC) provider created for your cluster. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/enable-iam-roles-for-service-accounts.html">Enabling IAM roles for service accounts on your cluster</a> in the <i>Amazon EKS User Guide</i>.</p> </note>',
          })
          .exactOptional(),
        resolveConflicts: z
          .enum(['OVERWRITE', 'NONE', 'PRESERVE'])
          .meta({
            description:
              "<p>How to resolve field value conflicts for an Amazon EKS add-on if you've changed a value from the Amazon EKS default value. Conflicts are handled based on the option you choose:</p> <ul> <li> <p> <b>None</b> – Amazon EKS doesn't change the value. The update might fail.</p> </li> <li> <p> <b>Overwrite</b> – Amazon EKS overwrites the changed value back to the Amazon EKS default value.</p> </li> <li> <p> <b>Preserve</b> – Amazon EKS preserves the value. If you choose this option, we recommend that you test any field and value changes on a non-production cluster before updating the add-on on your production cluster.</p> </li> </ul>",
          })
          .exactOptional(),
        clientRequestToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          })
          .exactOptional(),
        configurationValues: z
          .string()
          .meta({
            description:
              'The set of configuration values for the add-on that\'s created. The values that you provide are validated against the schema in <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonConfiguration.html">DescribeAddonConfiguration</a>.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:name/update-config',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        resourcesVpcConfig: z
          .object({
            subnetIds: z
              .intersection(
                StringListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specify subnets for your Amazon EKS nodes. Amazon EKS creates cross-account elastic network interfaces in these subnets to allow communication between your nodes and the Kubernetes control plane.',
                  }),
              )
              .exactOptional(),
            securityGroupIds: z
              .intersection(
                StringListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specify one or more security groups for the cross-account elastic network interfaces that Amazon EKS creates to use that allow communication between your nodes and the Kubernetes control plane. If you don\'t specify any security groups, then familiarize yourself with the difference between Amazon EKS defaults for clusters deployed with Kubernetes. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/sec-group-reqs.html">Amazon EKS security group considerations</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
                  }),
              )
              .exactOptional(),
            endpointPublicAccess: z
              .intersection(
                BoxedBooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Set this value to <code>false</code> to disable public access to your cluster\'s Kubernetes API server endpoint. If you disable public access, your cluster\'s Kubernetes API server can only receive requests from within the cluster VPC. The default value for this parameter is <code>true</code>, which enables public access for your Kubernetes API server. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
                  }),
              )
              .exactOptional(),
            endpointPrivateAccess: z
              .intersection(
                BoxedBooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Set this value to <code>true</code> to enable private access for your cluster\'s Kubernetes API server endpoint. If you enable private access, Kubernetes API requests from within your cluster\'s VPC use the private VPC endpoint. The default value for this parameter is <code>false</code>, which disables private access for your Kubernetes API server. If you disable private access and you have nodes or Fargate pods in the cluster, then ensure that <code>publicAccessCidrs</code> includes the necessary CIDR blocks for communication with the nodes or Fargate pods. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
                  }),
              )
              .exactOptional(),
            publicAccessCidrs: z
              .intersection(
                StringListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The CIDR blocks that are allowed access to your cluster\'s public Kubernetes API server endpoint. Communication to the endpoint from addresses outside of the CIDR blocks that you specify is denied. The default value is <code>0.0.0.0/0</code>. If you\'ve disabled private endpoint access and you have nodes or Fargate pods in the cluster, then ensure that you specify the necessary CIDR blocks. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An object representing the VPC configuration to use for an Amazon EKS cluster.',
          })
          .exactOptional(),
        logging: z
          .object({
            clusterLogging: z
              .intersection(
                LogSetupsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The cluster control plane logging configuration for your cluster.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An object representing the logging configuration for resources in your cluster.',
          })
          .exactOptional(),
        clientRequestToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:name/node-groups/:nodegroupName/update-config',
    sValidator('param', z.object({ name: z.string(), nodegroupName: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        labels: z
          .object({
            addOrUpdateLabels: z
              .intersection(
                LabelsMapSchema,
                z.any().meta({ description: 'Kubernetes labels to be added or updated.' }),
              )
              .exactOptional(),
            removeLabels: z
              .intersection(
                LabelsKeyListSchema,
                z.any().meta({ description: 'Kubernetes labels to be removed.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An object representing a Kubernetes label change for a managed node group.',
          })
          .exactOptional(),
        taints: z
          .object({
            addOrUpdateTaints: z
              .intersection(
                TaintsListSchema,
                z.any().meta({ description: 'Kubernetes taints to be added or updated.' }),
              )
              .exactOptional(),
            removeTaints: z
              .intersection(
                TaintsListSchema,
                z.any().meta({ description: 'Kubernetes taints to remove.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An object representing the details of an update to a taints payload. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on managed node groups</a>.',
          })
          .exactOptional(),
        scalingConfig: z
          .object({
            minSize: z
              .intersection(
                ZeroCapacitySchema,
                z
                  .any()
                  .meta({
                    description:
                      'The minimum number of nodes that the managed node group can scale in to.',
                  }),
              )
              .exactOptional(),
            maxSize: z
              .intersection(
                CapacitySchema,
                z
                  .any()
                  .meta({
                    description:
                      'The maximum number of nodes that the managed node group can scale out to. For information about the maximum number that you can specify, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service-quotas.html">Amazon EKS service quotas</a> in the <i>Amazon EKS User Guide</i>.',
                  }),
              )
              .exactOptional(),
            desiredSize: z
              .intersection(
                ZeroCapacitySchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>The current number of nodes that the managed node group should maintain.</p> <important> <p>If you use Cluster Autoscaler, you shouldn't change the desiredSize value directly, as this can cause the Cluster Autoscaler to suddenly scale up or scale down.</p> </important> <p>Whenever this parameter changes, the number of worker nodes in the node group is updated to the specified size. If this parameter is given a value that is smaller than the current number of running worker nodes, the necessary number of worker nodes are terminated to match the given value. When using CloudFormation, no action occurs if you remove this parameter from your CFN template.</p> <p>This parameter can be different from minSize in some cases, such as when starting with extra hosts for testing. This parameter can also be different when you want to start with an estimated number of needed hosts, but let Cluster Autoscaler reduce the number if there are too many. When Cluster Autoscaler is used, the desiredSize parameter is altered by Cluster Autoscaler (but can be out-of-date for short periods of time). Cluster Autoscaler doesn't scale a managed node group lower than minSize or higher than maxSize.</p>",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An object representing the scaling configuration details for the Auto Scaling group that is associated with your node group. When creating a node group, you must specify all or none of the properties. When updating a node group, you can specify any or none of the properties.',
          })
          .exactOptional(),
        updateConfig: z
          .object({
            maxUnavailable: z
              .intersection(
                NonZeroIntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The maximum number of nodes unavailable at once during a version update. Nodes will be updated in parallel. This value or <code>maxUnavailablePercentage</code> is required to have a value.The maximum number is 100.',
                  }),
              )
              .exactOptional(),
            maxUnavailablePercentage: z
              .intersection(
                PercentCapacitySchema,
                z
                  .any()
                  .meta({
                    description:
                      'The maximum percentage of nodes unavailable during a version update. This percentage of nodes will be updated in parallel, up to 100 nodes at once. This value or <code>maxUnavailable</code> is required to have a value.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The node group update configuration.' })
          .exactOptional(),
        clientRequestToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clusters/:name/node-groups/:nodegroupName/update-version',
    sValidator('param', z.object({ name: z.string(), nodegroupName: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        version: z
          .string()
          .meta({
            description:
              'The Kubernetes version to update to. If no version is specified, then the Kubernetes version of the node group does not change. You can specify the Kubernetes version of the cluster to update the node group to the latest AMI version of the cluster\'s Kubernetes version. If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>version</code>, or the node group update will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
          })
          .exactOptional(),
        releaseVersion: z
          .string()
          .meta({
            description:
              '<p>The AMI version of the Amazon EKS optimized AMI to use for the update. By default, the latest available AMI version for the node group\'s Kubernetes version is used. For information about Linux versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-linux-ami-versions.html">Amazon EKS optimized Amazon Linux AMI versions</a> in the <i>Amazon EKS User Guide</i>. Amazon EKS managed node groups support the November 2022 and later releases of the Windows AMIs. For information about Windows versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-ami-versions-windows.html">Amazon EKS optimized Windows AMI versions</a> in the <i>Amazon EKS User Guide</i>.</p> <p>If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>releaseVersion</code>, or the node group update will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.</p>',
          })
          .exactOptional(),
        launchTemplate: z
          .object({
            name: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The name of the launch template.</p> <p>You must specify either the launch template name or the launch template ID in the request, but not both.</p>',
                  }),
              )
              .exactOptional(),
            version: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The version number of the launch template to use. If no version is specified, then the template's default version is used.",
                  }),
              )
              .exactOptional(),
            id: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The ID of the launch template.</p> <p>You must specify either the launch template ID or the launch template name in the request, but not both.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>An object representing a node group launch template specification. The launch template can\'t include <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateNetworkInterface.html"> <code>SubnetId</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_IamInstanceProfile.html"> <code>IamInstanceProfile</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotInstances.html"> <code>RequestSpotInstances</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_HibernationOptionsRequest.html"> <code>HibernationOptions</code> </a>, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_TerminateInstances.html"> <code>TerminateInstances</code> </a>, or the node group deployment or update will fail. For more information about launch templates, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html"> <code>CreateLaunchTemplate</code> </a> in the Amazon EC2 API Reference. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.</p> <p>You must specify either the launch template ID or the launch template name in the request, but not both.</p>',
          })
          .exactOptional(),
        force: z
          .boolean()
          .meta({
            description:
              "Force the update if the existing node group's pods are unable to be drained due to a pod disruption budget issue. If an update fails because pods could not be drained, you can force the update after it fails to terminate the old node whether or not any pods are running on the node.",
          })
          .exactOptional(),
        clientRequestToken: z
          .string()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
