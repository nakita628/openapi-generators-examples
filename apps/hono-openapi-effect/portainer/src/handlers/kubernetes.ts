import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  KubernetesK8sApplicationSchema,
  KubernetesK8sApplicationResourceSchema,
  KubernetesK8sClusterRoleSchema,
  KubernetesK8sClusterRoleBindingSchema,
  KubernetesK8sConfigMapSchema,
  KubernetesK8sConfigMapWriteRequestSchema,
  KubernetesK8sCronJobSchema,
  KubernetesK8sCronJobDeleteRequestsSchema,
  KubernetesK8sDashboardSchema,
  KubernetesK8sDeploymentPatchRequestSchema,
  KubernetesK8sDeploymentRollbackRequestSchema,
  KubernetesK8sDeploymentScaleRequestSchema,
  KubernetesK8sDeploymentWriteRequestSchema,
  KubernetesK8sEventSchema,
  KubernetesK8sIngressClassSchema,
  KubernetesK8sIngressControllerSchema,
  KubernetesK8sIngressDeleteRequestsSchema,
  KubernetesK8sIngressInfoSchema,
  KubernetesK8sJobSchema,
  KubernetesK8sJobDeleteRequestsSchema,
  KubernetesK8sNamespaceDetailsSchema,
  KubernetesK8sPVCResizeRequestSchema,
  KubernetesK8sPVReclaimPolicyRequestSchema,
  KubernetesK8sPersistentVolumeSchema,
  KubernetesK8sPersistentVolumeClaimSchema,
  KubernetesK8sPersistentVolumeClaimCreateRequestSchema,
  KubernetesK8sRoleSchema,
  KubernetesK8sRoleBindingSchema,
  KubernetesK8sRoleBindingDeleteRequestsSchema,
  KubernetesK8sRoleDeleteRequestsSchema,
  KubernetesK8sSecretSchema,
  KubernetesK8sSecretWriteRequestSchema,
  KubernetesK8sServiceAccountSchema,
  KubernetesK8sServiceAccountDeleteRequestsSchema,
  KubernetesK8sServiceAccountImagePullSecretsUpdatePayloadSchema,
  KubernetesK8sServiceDeleteRequestsSchema,
  KubernetesK8sServiceInfoSchema,
  KubernetesK8sStorageClassSchema,
  KubernetesK8sVolumeDeleteRequestSchema,
  KubernetesK8sVolumeInfoSchema,
  KubernetesKubernetesCreateNamespaceResponseSchema,
  KubernetesKubernetesDeploymentListResponseSchema,
  KubernetesKubernetesDeploymentResponseSchema,
  KubernetesKubernetesNodeResponseSchema,
  KubernetesKubernetesPodListResponseSchema,
  KubernetesKubernetesReplicaSetListResponseSchema,
  KubernetesKubernetesResourceQuotaListResponseSchema,
  KubernetesDescribeResourceResponseSchema,
  KubernetesDrainNodePayloadSchema,
  KubernetesKubernetesVersionResponseSchema,
  KubernetesManifestDryRunPayloadSchema,
  KubernetesManifestDryRunResponseSchema,
  KubernetesNamespacesToggleSystemPayloadSchema,
  PortainerK8sNamespaceInfoSchema,
  PortainerK8sNodesLimitsSchema,
  V1beta1NodeMetricsSchema,
  V1beta1NodeMetricsListSchema,
  V1beta1PodMetricsSchema,
  V1beta1PodMetricsListSchema,
} from '../components'

export const kubernetesHandler = new Hono()
  .get(
    '/kubernetes/:id/applications',
    describeRoute({
      description:
        'Get a list of applications across all namespaces in the cluster. If the nodeName is provided, it will return the applications running on that node.\n**Access policy**: authenticated',
      operationId: 'GetAllKubernetesApplications',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sApplicationSchema)),
              ),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': {
          description:
            'Server error occurred while attempting to retrieve the list of applications from the cluster.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary:
        'Get a list of applications across all namespaces in the cluster. If the nodeName is provided, it will return the applications running on that node.',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, nodeName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/applications/count',
    describeRoute({
      description:
        'Get the count of Applications across all namespaces in the cluster. If the nodeName is provided, it will return the count of applications running on that node.\n**Access policy**: Authenticated user.',
      operationId: 'GetAllKubernetesApplicationsCount',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': {
          description:
            'Server error occurred while attempting to retrieve the count of all applications from the cluster.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get Applications count',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kubernetes/:id/cluster_role_bindings/delete',
    describeRoute({
      description:
        'Delete the provided list of cluster role bindings.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteClusterRoleBindings',
      responses: {
        '204': { description: 'Success' },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': {
          description:
            'Unable to find an environment with the specified identifier or unable to find a specific cluster role binding.',
        },
        '500': {
          description: 'Server error occurred while attempting to delete cluster role bindings.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Delete cluster role bindings',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kubernetes/:id/cluster_roles/delete',
    describeRoute({
      description:
        'Delete the provided list of cluster roles.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteClusterRoles',
      responses: {
        '204': { description: 'Success' },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': {
          description:
            'Unable to find an environment with the specified identifier or unable to find a specific cluster role.',
        },
        '500': { description: 'Server error occurred while attempting to delete cluster roles.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Delete cluster roles',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/clusterrolebindings',
    describeRoute({
      description:
        'Get a list of kubernetes cluster role bindings within the given environment at the cluster level.\n**Access policy**: Authenticated user.',
      operationId: 'GetAllKubernetesClusterRoleBindings',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sClusterRoleBindingSchema)),
              ),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': {
          description:
            'Server error occurred while attempting to retrieve the list of cluster role bindings.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get a list of kubernetes cluster role bindings',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/clusterroles',
    describeRoute({
      description:
        'Get a list of kubernetes cluster roles within the given environment at the cluster level.\n**Access policy**: Authenticated user.',
      operationId: 'GetAllKubernetesClusterRoles',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sClusterRoleSchema)),
              ),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': {
          description:
            'Server error occurred while attempting to retrieve the list of cluster roles.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get a list of kubernetes cluster roles',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/configmaps',
    describeRoute({
      description:
        'Get a list of ConfigMaps across all namespaces in the cluster. For non-admin users, it will only return ConfigMaps based on the namespaces that they have access to.\n**Access policy**: Authenticated user.',
      operationId: 'GetAllKubernetesConfigMaps',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sConfigMapSchema)),
              ),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': {
          description:
            'Server error occurred while attempting to retrieve all configmaps from the cluster.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get a list of ConfigMaps',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isUsed: Schema.String.check(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/configmaps/count',
    describeRoute({
      description:
        'Get the count of ConfigMaps across all namespaces in the cluster. For non-admin users, it will only return the count of ConfigMaps based on the namespaces that they have access to.\n**Access policy**: Authenticated user.',
      operationId: 'GetAllKubernetesConfigMapsCount',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': {
          description:
            'Server error occurred while attempting to retrieve the count of all configmaps from the cluster.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get ConfigMaps count',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/cron_jobs',
    describeRoute({
      description:
        'Get a list of kubernetes Cron Jobs that the user has access to.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesCronJobs',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sCronJobSchema))),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': {
          description: 'Server error occurred while attempting to retrieve the list of Cron Jobs.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get a list of kubernetes Cron Jobs',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kubernetes/:id/cron_jobs/delete',
    describeRoute({
      description: 'Delete the provided list of Cron Jobs.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteCronJobs',
      responses: {
        '204': { description: 'Success' },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': {
          description:
            'Unable to find an environment with the specified identifier or unable to find a specific service account.',
        },
        '500': { description: 'Server error occurred while attempting to delete Cron Jobs.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Delete Cron Jobs',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(KubernetesK8sCronJobDeleteRequestsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/dashboard',
    describeRoute({
      description:
        'Get the dashboard summary data which is simply a count of a range of different commonly used kubernetes resources.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesDashboard',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sDashboardSchema)),
              ),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get the dashboard summary data',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/deployments',
    describeRoute({
      description:
        'Get the list of Kubernetes deployments across all namespaces the user can access.\n**Access policy**: Authenticated user.',
      operationId: 'getAllKubernetesDeployments',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(KubernetesKubernetesDeploymentListResponseSchema),
              ),
            },
          },
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '500': {
          description: 'Server error occurred while attempting to retrieve the deployments.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get Kubernetes deployments',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          labelSelector: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/describe',
    describeRoute({
      description:
        'Get a description of a kubernetes resource.\n**Access policy**: Authenticated user.',
      operationId: 'DescribeResource',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KubernetesDescribeResourceResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': {
          description: 'Server error occurred while attempting to retrieve resource description',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get a description of a kubernetes resource',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          kind: Schema.String,
          namespace: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/events',
    describeRoute({
      description: 'Get events by query param resourceId\n**Access policy**: Authenticated user.',
      operationId: 'getAllKubernetesEvents',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sEventSchema))),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '500': { description: 'Server error occurred while attempting to retrieve the events.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Gets kubernetes events',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/ingressclasses',
    describeRoute({
      description:
        'Get the list of Kubernetes ingress classes (cluster-scoped), as read\nmodels, distinct from the ingress controllers returned by /ingresscontrollers.\n**Access policy**: Authenticated user.',
      operationId: 'getKubernetesIngressClasses',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sIngressClassSchema)),
              ),
            },
          },
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '500': {
          description: 'Server error occurred while attempting to retrieve the ingress classes.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get Kubernetes ingress classes',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/ingresscontrollers',
    describeRoute({
      description:
        "Get a list of ingress controllers for the given environment. If the allowedOnly query parameter is set, only ingress controllers that are allowed by the environment's ingress configuration will be returned.\n**Access policy**: Authenticated user.",
      operationId: 'GetAllKubernetesIngressControllers',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sIngressControllerSchema)),
              ),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': {
          description: 'Server error occurred while attempting to retrieve ingress controllers',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get a list of ingress controllers',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allowedOnly: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/kubernetes/:id/ingresscontrollers',
    describeRoute({
      description:
        'Update (block/unblock) ingress controllers for the provided environment.\n**Access policy**: Authenticated user.',
      operationId: 'UpdateKubernetesIngressControllers',
      responses: {
        '204': { description: 'Success' },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': {
          description:
            'Unable to find an environment with the specified identifier or unable to find the ingress controllers to update.',
        },
        '500': {
          description: 'Server error occurred while attempting to update ingress controllers.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Update (block/unblock) ingress controllers',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sIngressControllerSchema)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/ingresses',
    describeRoute({
      description:
        'Get kubernetes ingresses at the cluster level for the provided environment.\n**Access policy**: Authenticated user.',
      operationId: 'GetAllKubernetesClusterIngresses',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sIngressInfoSchema)),
              ),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': { description: 'Server error occurred while attempting to retrieve ingresses.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get kubernetes ingresses at the cluster level',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          withServices: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/ingresses/count',
    describeRoute({
      description:
        'Get the number of kubernetes ingresses within the given environment.\n**Access policy**: Authenticated user.',
      operationId: 'GetAllKubernetesClusterIngressesCount',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': {
          description: 'Server error occurred while attempting to retrieve ingresses count.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get Ingresses count',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kubernetes/:id/ingresses/delete',
    describeRoute({
      description:
        'Delete one or more Ingresses in the provided environment.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteKubernetesIngresses',
      responses: {
        '204': { description: 'Success' },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': {
          description:
            'Unable to find an environment with the specified identifier or unable to find a specific ingress.',
        },
        '500': {
          description: 'Server error occurred while attempting to delete specified ingresses.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Delete one or more Ingresses',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(KubernetesK8sIngressDeleteRequestsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/jobs',
    describeRoute({
      description:
        'Get a list of kubernetes Jobs that the user has access to.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesJobs',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sJobSchema))),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': {
          description: 'Server error occurred while attempting to retrieve the list of Jobs.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get a list of kubernetes Jobs',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeCronJobChildren: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kubernetes/:id/jobs/delete',
    describeRoute({
      description: 'Delete the provided list of Jobs.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteJobs',
      responses: {
        '204': { description: 'Success' },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': {
          description:
            'Unable to find an environment with the specified identifier or unable to find a specific service account.',
        },
        '500': { description: 'Server error occurred while attempting to delete Jobs.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Delete Jobs',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(KubernetesK8sJobDeleteRequestsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kubernetes/:id/manifests/dry_run',
    describeRoute({
      description:
        'Validate Kubernetes manifests against the cluster with a server-side dry-run apply, without persisting anything.\nEach resource is reported on its own, so a rejected resource does not hide the outcome of the others.\nThe dry-run runs with the permissions of the requesting user, so it also surfaces missing permissions.\nA resource living in a namespace created by another manifest of the same request is reported as failed, because the dry-run never persists that namespace.\n**Access policy**: authenticated',
      operationId: 'DryRunKubernetesManifests',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KubernetesManifestDryRunResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': { description: 'Server error occurred while attempting to validate the manifests.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Validate Kubernetes manifests without applying them',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(KubernetesManifestDryRunPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/max_resource_limits',
    describeRoute({
      description:
        'Get max CPU and memory limits (unused resources) of all nodes within k8s cluster.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesMaxResourceLimits',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerK8sNodesLimitsSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': { description: 'Server error occurred while attempting to retrieve nodes limits.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get max CPU and memory limits of all nodes within k8s cluster',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/metrics/applications_resources',
    describeRoute({
      description:
        'Get the total CPU (cores) and memory (bytes) requests and limits of all applications across all namespaces.\n**Access policy**: Authenticated user.',
      operationId: 'GetApplicationsResources',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KubernetesK8sApplicationResourceSchema)),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': {
          description:
            'Server error occurred while attempting to retrieve the total resource requests and limits for all applications from the cluster.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get the total resource requests and limits of all applications',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ node: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/metrics/nodes',
    describeRoute({
      description:
        'Get a list of metrics associated with all nodes of a cluster.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesMetricsForAllNodes',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V1beta1NodeMetricsListSchema)),
            },
          },
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '500': {
          description:
            'Server error occurred while attempting to retrieve the list of nodes with their live metrics.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get a list of nodes with their live metrics',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/metrics/nodes/:name',
    describeRoute({
      description:
        'Get live metrics for the specified node.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesMetricsForNode',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V1beta1NodeMetricsSchema)),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '500': {
          description:
            'Server error occurred while attempting to retrieve the live metrics for the specified node.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get live metrics for a node',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/metrics/pods/:namespace/:name',
    describeRoute({
      description:
        'Get live metrics for the specified pod.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesMetricsForPod',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V1beta1PodMetricsSchema)),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '500': {
          description:
            'Server error occurred while attempting to retrieve the live metrics for the specified pod.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get live metrics for a pod',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
          name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/metrics/pods/namespace/:namespace',
    describeRoute({
      description:
        'Get a list of pods with their live metrics for the specified namespace.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesMetricsForAllPods',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V1beta1PodMetricsListSchema)),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but is not authorized to access pod metrics in the specified namespace. Check your user roles and permissions.',
        },
        '500': {
          description:
            'Server error occurred while attempting to retrieve the list of pods with their live metrics.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get a list of pods with their live metrics',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/namespaces',
    describeRoute({
      description:
        'Get a list of all namespaces within the given environment based on the user role and permissions. If the user is an admin, they can access all namespaces. If the user is not an admin, they can only access namespaces that they have access to.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesNamespaces',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(PortainerK8sNamespaceInfoSchema)),
              ),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': {
          description: 'Server error occurred while attempting to retrieve the list of namespaces.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get a list of namespaces',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          withResourceQuota: Schema.optionalKey(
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
          withUnhealthyEvents: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/kubernetes/:id/namespaces',
    describeRoute({
      description:
        'Update a namespace within the given environment.\n**Access policy**: Authenticated user.',
      operationId: 'UpdateKubernetesNamespaceDeprecated',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerK8sNamespaceInfoSchema)),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': {
          description:
            'Unable to find an environment with the specified identifier or unable to find a specific namespace.',
        },
        '500': { description: 'Server error occurred while attempting to update the namespace.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Update a namespace',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(KubernetesK8sNamespaceDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kubernetes/:id/namespaces',
    describeRoute({
      description:
        'Create a namespace within the given environment.\n**Access policy**: Authenticated user.',
      operationId: 'CreateKubernetesNamespace',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(KubernetesKubernetesCreateNamespaceResponseSchema),
              ),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '409': { description: 'Conflict - the namespace already exists.' },
        '500': { description: 'Server error occurred while attempting to create the namespace.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Create a namespace',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(KubernetesK8sNamespaceDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/kubernetes/:id/namespaces',
    describeRoute({
      description:
        'Delete one or more kubernetes namespaces within the given environment.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteKubernetesNamespace',
      responses: {
        '200': {
          description: 'Success',
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '403': { description: 'Unauthorized access or operation not allowed.' },
        '500': { description: 'Server error occurred while attempting to delete the namespace.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Delete kubernetes namespaces',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace',
    describeRoute({
      description:
        'Get namespace details for the provided namespace within the given environment.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesNamespace',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerK8sNamespaceInfoSchema)),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': {
          description:
            'Unable to find an environment with the specified identifier or unable to find a specific namespace.',
        },
        '500': {
          description:
            'Server error occurred while attempting to retrieve specified namespace information.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get namespace details',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          withResourceQuota: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/kubernetes/:id/namespaces/:namespace',
    describeRoute({
      description:
        'Update a namespace within the given environment.\n**Access policy**: Authenticated user.',
      operationId: 'UpdateKubernetesNamespace',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerK8sNamespaceInfoSchema)),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': {
          description:
            'Unable to find an environment with the specified identifier or unable to find a specific namespace.',
        },
        '500': { description: 'Server error occurred while attempting to update the namespace.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Update a namespace',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(KubernetesK8sNamespaceDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kubernetes/:id/namespaces/:namespace/configmaps',
    describeRoute({
      description:
        "Create a ConfigMap in the given namespace. The response carries the\ncreated ConfigMap's metadata only, not its data.\n**Access policy**: Authenticated user.",
      operationId: 'CreateKubernetesConfigMap',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KubernetesK8sConfigMapSchema)),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '409': { description: 'A configmap with the same name already exists in the namespace.' },
        '500': { description: 'Server error occurred while attempting to create the configmap.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Create a ConfigMap',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(KubernetesK8sConfigMapWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/configmaps/:configmap',
    describeRoute({
      description:
        'Get a ConfigMap by name for a given namespace.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesConfigMap',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KubernetesK8sConfigMapSchema)),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': {
          description:
            'Unable to find an environment with the specified identifier or a configmap with the specified name in the given namespace.',
        },
        '500': {
          description:
            'Server error occurred while attempting to retrieve a configmap by name within the specified namespace.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get a ConfigMap',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
          configmap: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/kubernetes/:id/namespaces/:namespace/configmaps/:configmap',
    describeRoute({
      description:
        "Update a ConfigMap in the given namespace. A nil field leaves the live\nvalue untouched, so an empty map clears it, and binary data is preserved.\nThe response carries the updated ConfigMap's metadata only.\n**Access policy**: Authenticated user.",
      operationId: 'UpdateKubernetesConfigMap',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KubernetesK8sConfigMapSchema)),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields, fields not meeting validation criteria, or a payload name that does not match the route.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find the configmap to update.' },
        '500': { description: 'Server error occurred while attempting to update the configmap.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Update a ConfigMap',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
          configmap: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(KubernetesK8sConfigMapWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/kubernetes/:id/namespaces/:namespace/configmaps/:configmap',
    describeRoute({
      description:
        'Delete a ConfigMap in the given namespace.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteKubernetesConfigMap',
      responses: {
        '204': { description: 'Success' },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find the configmap to delete.' },
        '500': { description: 'Server error occurred while attempting to delete the configmap.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Delete a ConfigMap',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
          configmap: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/deployments',
    describeRoute({
      description:
        'Get the list of Kubernetes deployments in the given namespace.\n**Access policy**: Authenticated user.',
      operationId: 'getKubernetesDeploymentsForNamespace',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(KubernetesKubernetesDeploymentListResponseSchema),
              ),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '500': {
          description:
            'Server error occurred while attempting to retrieve the deployments within the specified namespace.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get Kubernetes deployments within a namespace',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          labelSelector: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kubernetes/:id/namespaces/:namespace/deployments',
    describeRoute({
      description:
        'Create a deployment in the given namespace. The namespace comes from the\nroute, and the payload models the fields the deployment forms drive.\n**Access policy**: Authenticated user.',
      operationId: 'CreateKubernetesDeployment',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(KubernetesKubernetesDeploymentResponseSchema),
              ),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '409': { description: 'A deployment with the same name already exists in the namespace.' },
        '500': { description: 'Server error occurred while attempting to create the deployment.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Create a Kubernetes deployment',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(KubernetesK8sDeploymentWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/deployments/:name',
    describeRoute({
      description:
        'Get a Kubernetes deployment in the given namespace. The response is\ntrimmed of server-managed and heavy fields (managed fields,\nlast-applied-config annotation) while preserving the full pod template,\nspec and resourceVersion so an edit form can be reconstructed from the\nlive cluster and the workload subsequently updated.\n**Access policy**: Authenticated user.',
      operationId: 'getKubernetesDeployment',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(KubernetesKubernetesDeploymentResponseSchema),
              ),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '500': {
          description: 'Server error occurred while attempting to retrieve the deployment.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get a Kubernetes deployment',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
          name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/kubernetes/:id/namespaces/:namespace/deployments/:name',
    describeRoute({
      description:
        'Update a deployment in the given namespace. The payload is merged onto the\nlive deployment: fields it does not model, such as the update strategy or\nthe pod affinity rules, are preserved, and a field left out leaves the live\nvalue untouched. The selector is immutable and is ignored.\n**Access policy**: Authenticated user.',
      operationId: 'UpdateKubernetesDeployment',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(KubernetesKubernetesDeploymentResponseSchema),
              ),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields, fields not meeting validation criteria, or a payload name that does not match the route.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find the deployment to update.' },
        '409': { description: 'The deployment was modified concurrently.' },
        '500': { description: 'Server error occurred while attempting to update the deployment.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Update a Kubernetes deployment',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
          name: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(KubernetesK8sDeploymentWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/kubernetes/:id/namespaces/:namespace/deployments/:name',
    describeRoute({
      description:
        'Delete a deployment in the given namespace. The replica sets and pods it\nowns are garbage collected by the cluster.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteKubernetesDeployment',
      responses: {
        '204': { description: 'Success' },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find the deployment to delete.' },
        '500': { description: 'Server error occurred while attempting to delete the deployment.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Delete a Kubernetes deployment',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
          name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/kubernetes/:id/namespaces/:namespace/deployments/:name',
    describeRoute({
      description:
        'Add or overwrite annotations on a deployment and on the pods it creates.\nAnnotations the payload does not name are kept. Changing a pod annotation\nrolls the workload, which is how a rollout restart is triggered.\n**Access policy**: Authenticated user.',
      operationId: 'PatchKubernetesDeployment',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(KubernetesKubernetesDeploymentResponseSchema),
              ),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find the deployment to annotate.' },
        '500': {
          description: 'Server error occurred while attempting to annotate the deployment.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Annotate a Kubernetes deployment',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
          name: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(KubernetesK8sDeploymentPatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kubernetes/:id/namespaces/:namespace/deployments/:name/rollback',
    describeRoute({
      description:
        'Roll a deployment back to an earlier revision by replaying the pod template\nthe corresponding replica set recorded. A revision of 0, or an omitted one,\nselects the revision immediately before the current.\n**Access policy**: Authenticated user.',
      operationId: 'RollbackKubernetesDeployment',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(KubernetesKubernetesDeploymentResponseSchema),
              ),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': {
          description:
            'Unable to find the deployment, or the requested revision is not part of its rollout history.',
        },
        '500': {
          description: 'Server error occurred while attempting to roll the deployment back.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Roll a Kubernetes deployment back',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
          name: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(KubernetesK8sDeploymentRollbackRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/kubernetes/:id/namespaces/:namespace/deployments/:name/scale',
    describeRoute({
      description:
        'Set the desired replica count of a deployment in the given namespace.\n**Access policy**: Authenticated user.',
      operationId: 'ScaleKubernetesDeployment',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(KubernetesKubernetesDeploymentResponseSchema),
              ),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find the deployment to scale.' },
        '500': { description: 'Server error occurred while attempting to scale the deployment.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Scale a Kubernetes deployment',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
          name: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(KubernetesK8sDeploymentScaleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/events',
    describeRoute({
      description:
        'Get events by optional query param resourceId for a given namespace.\n**Access policy**: Authenticated user.',
      operationId: 'getKubernetesEventsForNamespace',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sEventSchema))),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '500': {
          description:
            'Server error occurred while attempting to retrieve the events within the specified namespace.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Gets kubernetes events for namespace',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/ingresscontrollers',
    describeRoute({
      description:
        'Get a list of ingress controllers for the given environment in the provided namespace.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesIngressControllersByNamespace',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sIngressControllerSchema)),
              ),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': {
          description:
            'Unable to find an environment with the specified identifier or a namespace with the specified name.',
        },
        '500': {
          description:
            'Server error occurred while attempting to retrieve ingress controllers by a namespace',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get a list ingress controllers by namespace',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/kubernetes/:id/namespaces/:namespace/ingresscontrollers',
    describeRoute({
      description:
        'Update (block/unblock) ingress controllers by namespace for the provided environment.\n**Access policy**: Authenticated user.',
      operationId: 'UpdateKubernetesIngressControllersByNamespace',
      responses: {
        '204': { description: 'Success' },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': {
          description:
            'Server error occurred while attempting to update ingress controllers by namespace.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Update (block/unblock) ingress controllers by namespace',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sIngressControllerSchema)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/ingresses',
    describeRoute({
      description:
        'Get a list of Ingresses. If namespace is provided, it will return the list of Ingresses in that namespace.\n**Access policy**: Authenticated user.',
      operationId: 'GetAllKubernetesIngresses',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sIngressInfoSchema)),
              ),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': { description: 'Server error occurred while attempting to retrieve ingresses' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get a list of Ingresses',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/kubernetes/:id/namespaces/:namespace/ingresses',
    describeRoute({
      description:
        'Update an Ingress for the provided environment.\n**Access policy**: Authenticated user.',
      operationId: 'UpdateKubernetesIngress',
      responses: {
        '204': { description: 'Success' },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': {
          description:
            'Unable to find an environment with the specified identifier or unable to find the specified ingress.',
        },
        '500': {
          description: 'Server error occurred while attempting to update the specified ingress.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Update an Ingress',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(KubernetesK8sIngressInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kubernetes/:id/namespaces/:namespace/ingresses',
    describeRoute({
      description:
        'Create an Ingress for the provided environment.\n**Access policy**: Authenticated user.',
      operationId: 'CreateKubernetesIngress',
      responses: {
        '204': { description: 'Success' },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '409': {
          description:
            'Conflict - an ingress with the same name already exists in the specified namespace.',
        },
        '500': { description: 'Server error occurred while attempting to create an ingress.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Create an Ingress',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(KubernetesK8sIngressInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/ingresses/:ingress',
    describeRoute({
      description:
        'Get an Ingress by name for the provided environment.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesIngress',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KubernetesK8sIngressInfoSchema)),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': {
          description:
            'Unable to find an environment with the specified identifier or unable to find an ingress with the specified name.',
        },
        '500': { description: 'Server error occurred while attempting to retrieve an ingress.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get an Ingress by name',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
          ingress: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/persistent_volume_claims',
    describeRoute({
      description:
        'Get a list of PersistentVolumeClaims in the specified namespace.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesPersistentVolumeClaimsInNamespace',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sPersistentVolumeClaimSchema)),
              ),
            },
          },
        },
        '400': { description: 'Invalid request payload.' },
        '403': { description: 'Unauthorized access or operation not allowed.' },
        '500': {
          description:
            'Server error occurred while attempting to retrieve persistent volume claims.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get PersistentVolumeClaims in a namespace',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kubernetes/:id/namespaces/:namespace/persistent_volume_claims',
    describeRoute({
      description:
        'Create a PersistentVolumeClaim in the given namespace. The access mode\ndefaults to ReadWriteOnce and an omitted storage class leaves the choice to\nthe cluster default.\n**Access policy**: Authenticated user.',
      operationId: 'CreateKubernetesPersistentVolumeClaim',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KubernetesK8sPersistentVolumeClaimSchema)),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or a storage size that is not a valid quantity.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '409': {
          description:
            'A persistent volume claim with the same name already exists in the namespace.',
        },
        '500': {
          description:
            'Server error occurred while attempting to create the persistent volume claim.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Create a PersistentVolumeClaim',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(KubernetesK8sPersistentVolumeClaimCreateRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/persistent_volume_claims/:name',
    describeRoute({
      description:
        'Get a PersistentVolumeClaim by name within a namespace.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesPersistentVolumeClaim',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KubernetesK8sPersistentVolumeClaimSchema)),
            },
          },
        },
        '400': { description: 'Invalid request payload.' },
        '403': { description: 'Unauthorized access or operation not allowed.' },
        '404': { description: 'PVC not found.' },
        '500': {
          description:
            'Server error occurred while attempting to retrieve the persistent volume claim.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get a specific PersistentVolumeClaim',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
          name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/pods',
    describeRoute({
      description:
        'Get the list of Kubernetes pods in the given namespace.\n**Access policy**: Authenticated user.',
      operationId: 'getKubernetesPodsForNamespace',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(KubernetesKubernetesPodListResponseSchema),
              ),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '500': {
          description:
            'Server error occurred while attempting to retrieve the pods within the specified namespace.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get Kubernetes pods within a namespace',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          labelSelector: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/kubernetes/:id/namespaces/:namespace/pods/:name',
    describeRoute({
      description:
        'Delete a single Kubernetes pod in the given namespace. The owning\ncontroller (Deployment, StatefulSet, DaemonSet, ...) is responsible\nfor recreating the pod. For naked pods the pod is removed permanently.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteKubernetesPod',
      responses: {
        '204': { description: 'Success' },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': {
          description:
            'Unable to find an environment with the specified identifier or unable to find the specified pod.',
        },
        '500': { description: 'Server error occurred while attempting to delete the pod.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Delete a kubernetes pod',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
          name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/pods/:name/log',
    describeRoute({
      description:
        'Stream the logs for a pod in the given namespace as text/plain. When\nfollow is set the response stays open and emits new log lines until the\nclient disconnects. When the pod has more than one container, the\ncontainer query parameter is required.\n**Access policy**: Authenticated user.',
      operationId: 'getKubernetesPodLogs',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '500': { description: 'Server error occurred while attempting to retrieve the pod logs.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get logs for a Kubernetes pod',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
          name: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          container: Schema.optionalKey(Schema.String),
          tailLines: Schema.optionalKey(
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
          sinceSeconds: Schema.optionalKey(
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
          timestamps: Schema.optionalKey(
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
          previous: Schema.optionalKey(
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
          follow: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kubernetes/:id/namespaces/:namespace/pods/:name/restart',
    describeRoute({
      description:
        'Restart all containers in a single Kubernetes pod in place using\nthe Kubernetes 1.35 alpha pod-restart subresource. The pod itself\nis preserved. Requires the cluster to expose the corresponding\nsubresource (and the matching feature gate to be enabled).\n**Access policy**: Authenticated user.',
      operationId: 'RestartKubernetesPod',
      responses: {
        '204': { description: 'Success' },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': {
          description:
            'Unable to find an environment, the specified pod, or the cluster does not expose the pod-restart subresource (Kubernetes <1.35 or feature gate disabled).',
        },
        '405': {
          description:
            'The cluster does not support the pod-restart subresource (Kubernetes <1.35 or feature gate disabled).',
        },
        '500': { description: 'Server error occurred while attempting to restart the pod.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Restart all containers in a Kubernetes pod',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
          name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/replicasets',
    describeRoute({
      description:
        'Get the list of Kubernetes replica sets in the given namespace, optionally\nrestricted to those owned by a given deployment. This backs the deployment\nrevisions view. The response uses the Kubernetes list shape ({items: [...]}).\n**Access policy**: Authenticated user.',
      operationId: 'getKubernetesReplicaSets',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(KubernetesKubernetesReplicaSetListResponseSchema),
              ),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': {
          description: 'Unable to find the deployment given in the deployment query parameter.',
        },
        '500': {
          description:
            'Server error occurred while attempting to retrieve the replica sets within the specified namespace.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get Kubernetes replica sets within a namespace',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deployment: Schema.optionalKey(Schema.String),
          labelSelector: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/resource_quotas',
    describeRoute({
      description:
        'Get the list of Kubernetes resource quotas in the given namespace.\n**Access policy**: Authenticated user.',
      operationId: 'getKubernetesResourceQuotas',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(KubernetesKubernetesResourceQuotaListResponseSchema),
              ),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '500': {
          description:
            'Server error occurred while attempting to retrieve the resource quotas within the specified namespace.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get Kubernetes resource quotas within a namespace',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kubernetes/:id/namespaces/:namespace/secrets',
    describeRoute({
      description:
        "Create a Secret in the given namespace. Data values are sent as plain\nstrings and encoded server-side. The response carries the created\nSecret's metadata only, not its data.\n**Access policy**: Authenticated user.",
      operationId: 'CreateKubernetesSecret',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KubernetesK8sSecretSchema)),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '409': { description: 'A secret with the same name already exists in the namespace.' },
        '500': { description: 'Server error occurred while attempting to create the secret.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Create a Secret',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(KubernetesK8sSecretWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/secrets/:secret',
    describeRoute({
      description:
        'Get a Secret by name for a given namespace.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesSecret',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KubernetesK8sSecretSchema)),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': {
          description:
            'Server error occurred while attempting to retrieve a secret by name belong in a namespace.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get a Secret',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
          secret: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/kubernetes/:id/namespaces/:namespace/secrets/:secret',
    describeRoute({
      description:
        "Update a Secret in the given namespace. A nil field leaves the live value\nuntouched, so an empty map clears it, and the secret type cannot be\nchanged. The response carries the updated Secret's metadata only.\n**Access policy**: Authenticated user.",
      operationId: 'UpdateKubernetesSecret',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KubernetesK8sSecretSchema)),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields, fields not meeting validation criteria, or a payload name that does not match the route.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find the secret to update.' },
        '500': { description: 'Server error occurred while attempting to update the secret.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Update a Secret',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
          secret: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(KubernetesK8sSecretWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/kubernetes/:id/namespaces/:namespace/secrets/:secret',
    describeRoute({
      description:
        'Delete a Secret in the given namespace.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteKubernetesSecret',
      responses: {
        '204': { description: 'Success' },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find the secret to delete.' },
        '500': { description: 'Server error occurred while attempting to delete the secret.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Delete a Secret',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
          secret: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/service_accounts/:name',
    describeRoute({
      description:
        'Get a kubernetes service account in the given namespace.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesServiceAccount',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KubernetesK8sServiceAccountSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Permission denied' },
        '404': { description: 'Service account not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get a kubernetes service account',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
          name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/kubernetes/:id/namespaces/:namespace/service_accounts/:name/image_pull_secrets',
    describeRoute({
      description:
        'Replace the imagePullSecrets list on a service account with the provided list.\n**Access policy**: Authenticated user.',
      operationId: 'UpdateKubernetesServiceAccountImagePullSecrets',
      responses: {
        '204': { description: 'Success' },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': {
          description:
            'Unable to find an environment with the specified identifier, namespace, or service account.',
        },
        '500': {
          description:
            'Server error occurred while attempting to update image pull secrets for the service account.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Update image pull secrets for a service account',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
          name: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(KubernetesK8sServiceAccountImagePullSecretsUpdatePayloadSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/services',
    describeRoute({
      description:
        'Get a list of services for a given namespace.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesServicesByNamespace',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sServiceInfoSchema)),
              ),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': {
          description:
            'Server error occurred while attempting to retrieve all services for a namespace.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get a list of services for a given namespace',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/kubernetes/:id/namespaces/:namespace/services',
    describeRoute({
      description:
        'Update a service within a given namespace.\n**Access policy**: Authenticated user.',
      operationId: 'UpdateKubernetesService',
      responses: {
        '204': { description: 'Success' },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': {
          description:
            'Unable to find an environment with the specified identifier or unable to find the service to update.',
        },
        '500': { description: 'Server error occurred while attempting to update a service.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Update a service',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(KubernetesK8sServiceInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kubernetes/:id/namespaces/:namespace/services',
    describeRoute({
      description:
        'Create a service within a given namespace\n**Access policy**: Authenticated user.',
      operationId: 'CreateKubernetesService',
      responses: {
        '204': { description: 'Success' },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': { description: 'Server error occurred while attempting to create a service.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Create a service',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(KubernetesK8sServiceInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/kubernetes/:id/namespaces/:namespace/system',
    describeRoute({
      description:
        'Toggle the system state for a namespace\n**Access policy**: Administrator or environment administrator.',
      operationId: 'KubernetesNamespacesToggleSystem',
      responses: {
        '204': { description: 'Success' },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': {
          description:
            'Unable to find an environment with the specified identifier or unable to find the namespace to update.',
        },
        '500': {
          description:
            'Server error occurred while attempting to update the system state of the namespace.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Toggle the system state for a namespace',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(KubernetesNamespacesToggleSystemPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/namespaces/:namespace/volumes',
    describeRoute({
      description:
        'Get a list of kubernetes volumes within the specified namespace in the given environment (Endpoint). The Endpoint ID must be a valid Portainer environment identifier.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesVolumesInNamespace',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, KubernetesK8sVolumeInfoSchema),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '403': { description: 'Unauthorized access or operation not allowed.' },
        '500': {
          description:
            'Server error occurred while attempting to retrieve kubernetes volumes in the namespace.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get Kubernetes volumes within a namespace in the given Portainer environment',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          withApplications: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/namespaces/count',
    describeRoute({
      description:
        "Get the total number of kubernetes namespaces within the given environment, including the system namespaces. The total count depends on the user's role and permissions.\n**Access policy**: Authenticated user.",
      operationId: 'GetKubernetesNamespacesCount',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': {
          description: 'Server error occurred while attempting to compute the namespace count.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary:
        'Get the total number of kubernetes namespaces within the given Portainer environment.',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/nodes',
    describeRoute({
      description:
        'Returns the list of Kubernetes nodes for the selected environment.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesNodes',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(KubernetesKubernetesNodeResponseSchema)),
              ),
            },
          },
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource.',
        },
        '500': {
          description: 'Server error occurred while attempting to retrieve the list of nodes.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get Kubernetes cluster nodes',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kubernetes/:id/nodes/:name/drain',
    describeRoute({
      description:
        'Drain a Kubernetes node by safely evicting all pods from the node, preparing it for maintenance or removal\n**Access policy**: authenticated',
      operationId: 'drainNode',
      responses: {
        '204': { description: 'Success' },
        '400': {
          description:
            'Invalid request, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': {
          description:
            'Unable to find an environment with the specified identifier or unable to find the specified node.',
        },
        '500': { description: 'Server error occurred while attempting to drain node.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Drain a Kubernetes node',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          name: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(KubernetesDrainNodePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/nodes_limits',
    describeRoute({
      description:
        'Get CPU and memory limits of all nodes within k8s cluster.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesNodesLimits',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerK8sNodesLimitsSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': { description: 'Server error occurred while attempting to retrieve nodes limits.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get CPU and memory limits of all nodes within k8s cluster',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/persistent_volume_claims',
    describeRoute({
      description:
        'Get a list of all PersistentVolumeClaims within the given environment. Scoped by namespace for non-admin users.\n**Access policy**: Authenticated user.',
      operationId: 'GetAllKubernetesPersistentVolumeClaims',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sPersistentVolumeClaimSchema)),
              ),
            },
          },
        },
        '400': { description: 'Invalid request payload.' },
        '403': { description: 'Unauthorized access or operation not allowed.' },
        '500': {
          description:
            'Server error occurred while attempting to retrieve persistent volume claims.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get all PersistentVolumeClaims',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kubernetes/:id/persistent_volume_claims/delete',
    describeRoute({
      description:
        'Delete the provided list of PersistentVolumeClaims.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteKubernetesPersistentVolumeClaims',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Invalid request payload.' },
        '403': { description: 'Unauthorized access or operation not allowed.' },
        '500': {
          description: 'Server error occurred while attempting to delete persistent volume claims.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Delete PersistentVolumeClaims',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sVolumeDeleteRequestSchema)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/kubernetes/:id/persistent_volume_claims/resize',
    describeRoute({
      description:
        'Resize a PVC to a new size. The StorageClass must support volume expansion.\n**Access policy**: Authenticated user.',
      operationId: 'ResizeKubernetesPersistentVolumeClaim',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Invalid request payload.' },
        '403': { description: 'Unauthorized access or operation not allowed.' },
        '500': {
          description:
            'Server error occurred while attempting to resize the persistent volume claim.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Resize a PersistentVolumeClaim',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(KubernetesK8sPVCResizeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/persistent_volumes',
    describeRoute({
      description:
        'Get a list of all PersistentVolumes in the given environment.\n**Access policy**: Authenticated user.',
      operationId: 'GetAllKubernetesPersistentVolumes',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sPersistentVolumeSchema)),
              ),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '403': { description: 'Unauthorized access or operation not allowed.' },
        '500': {
          description: 'Server error occurred while attempting to retrieve persistent volumes.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get all PersistentVolumes in the cluster',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/persistent_volumes/:name',
    describeRoute({
      description:
        'Get a PersistentVolume by name in the given environment.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesPersistentVolume',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KubernetesK8sPersistentVolumeSchema)),
            },
          },
        },
        '400': { description: 'Invalid request payload.' },
        '403': { description: 'Unauthorized access or operation not allowed.' },
        '404': { description: 'PersistentVolume not found.' },
        '500': {
          description: 'Server error occurred while attempting to retrieve the persistent volume.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get a specific PersistentVolume',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kubernetes/:id/persistent_volumes/delete',
    describeRoute({
      description:
        'Delete the provided list of PersistentVolumes.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteKubernetesPersistentVolumes',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Invalid request payload.' },
        '403': { description: 'Unauthorized access or operation not allowed.' },
        '500': {
          description: 'Server error occurred while attempting to delete persistent volumes.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Delete PersistentVolumes',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/kubernetes/:id/persistent_volumes/reclaim_policy',
    describeRoute({
      description:
        'Update the reclaim policy of a PersistentVolume.\n**Access policy**: Authenticated user.',
      operationId: 'UpdateKubernetesPersistentVolumeReclaimPolicy',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Invalid request payload.' },
        '403': { description: 'Unauthorized access or operation not allowed.' },
        '500': { description: 'Server error occurred while attempting to update reclaim policy.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Update reclaim policy of a PersistentVolume',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(KubernetesK8sPVReclaimPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/pods',
    describeRoute({
      description:
        'Get the list of Kubernetes pods across all namespaces the user can access.\n**Access policy**: Authenticated user.',
      operationId: 'getAllKubernetesPods',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(KubernetesKubernetesPodListResponseSchema),
              ),
            },
          },
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '500': { description: 'Server error occurred while attempting to retrieve the pods.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get Kubernetes pods',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          labelSelector: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/rbac_enabled',
    describeRoute({
      description:
        'Check if RBAC is enabled in the specified Kubernetes cluster.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesRBACStatus',
      responses: {
        '200': {
          description: 'RBAC status',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': {
          description: 'Server error occurred while attempting to retrieve the RBAC status.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Check if RBAC is enabled',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kubernetes/:id/role_bindings/delete',
    describeRoute({
      description:
        'Delete the provided list of role bindings.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteRoleBindings',
      responses: {
        '204': { description: 'Success' },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': {
          description:
            'Unable to find an environment with the specified identifier or unable to find a specific role binding.',
        },
        '500': { description: 'Server error occurred while attempting to delete role bindings.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Delete role bindings',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(KubernetesK8sRoleBindingDeleteRequestsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/rolebindings',
    describeRoute({
      description:
        'Get a list of kubernetes role bindings that the user has access to.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesRoleBindings',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sRoleBindingSchema)),
              ),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': {
          description:
            'Server error occurred while attempting to retrieve the list of role bindings.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get a list of kubernetes role bindings',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/roles',
    describeRoute({
      description:
        'Get a list of kubernetes roles that the user has access to.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesRoles',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sRoleSchema))),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': {
          description: 'Server error occurred while attempting to retrieve the list of roles.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get a list of kubernetes roles',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kubernetes/:id/roles/delete',
    describeRoute({
      description: 'Delete the provided list of roles.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteRoles',
      responses: {
        '204': { description: 'Success' },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': {
          description:
            'Unable to find an environment with the specified identifier or unable to find a specific role.',
        },
        '500': { description: 'Server error occurred while attempting to delete roles.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Delete roles',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(KubernetesK8sRoleDeleteRequestsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/secrets',
    describeRoute({
      description:
        'Get a list of Secrets for a given namespace. If isUsed is set to true, information about the applications that use the secrets is also returned.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesSecrets',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sSecretSchema))),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': {
          description:
            'Server error occurred while attempting to retrieve all secrets from the cluster.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get a list of Secrets',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isUsed: Schema.String.check(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/secrets/count',
    describeRoute({
      description:
        'Get the count of Secrets across all namespaces that the user has access to.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesSecretsCount',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': {
          description:
            'Server error occurred while attempting to retrieve the count of all secrets from the cluster.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get Secrets count',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kubernetes/:id/service_accounts/delete',
    describeRoute({
      description:
        'Delete the provided list of service accounts.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteServiceAccounts',
      responses: {
        '204': { description: 'Success' },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': {
          description:
            'Unable to find an environment with the specified identifier or unable to find a specific service account.',
        },
        '500': {
          description: 'Server error occurred while attempting to delete service accounts.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Delete service accounts',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(KubernetesK8sServiceAccountDeleteRequestsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/serviceaccounts',
    describeRoute({
      description:
        'Get a list of kubernetes service accounts that the user has access to.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesServiceAccounts',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sServiceAccountSchema)),
              ),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': {
          description:
            'Server error occurred while attempting to retrieve the list of service accounts.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get a list of kubernetes service accounts',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/services',
    describeRoute({
      description:
        'Get a list of services that the user has access to.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesServices',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sServiceInfoSchema)),
              ),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': { description: 'Server error occurred while attempting to retrieve all services.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get a list of services',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          withApplications: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/services/count',
    describeRoute({
      description:
        'Get the count of services that the user has access to.\n**Access policy**: Authenticated user.',
      operationId: 'GetAllKubernetesServicesCount',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': {
          description:
            'Server error occurred while attempting to retrieve the total count of all services.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get services count',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kubernetes/:id/services/delete',
    describeRoute({
      description: 'Delete the provided list of services.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteKubernetesServices',
      responses: {
        '204': { description: 'Success' },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': {
          description:
            'Unable to find an environment with the specified identifier or unable to find a specific service.',
        },
        '500': { description: 'Server error occurred while attempting to delete services.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Delete services',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(KubernetesK8sServiceDeleteRequestsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/storage_classes',
    describeRoute({
      description:
        'Get a list of all StorageClasses in the given environment.\n**Access policy**: Authenticated user.',
      operationId: 'GetAllKubernetesStorageClasses',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sStorageClassSchema)),
              ),
            },
          },
        },
        '400': { description: 'Invalid request payload.' },
        '403': { description: 'Unauthorized access or operation not allowed.' },
        '500': {
          description: 'Server error occurred while attempting to retrieve storage classes.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get all StorageClasses',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/storage_classes/:name',
    describeRoute({
      description:
        'Get a StorageClass by name in the given environment.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesStorageClass',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KubernetesK8sStorageClassSchema)),
            },
          },
        },
        '400': { description: 'Invalid request payload.' },
        '403': { description: 'Unauthorized access or operation not allowed.' },
        '404': { description: 'StorageClass not found.' },
        '500': {
          description: 'Server error occurred while attempting to retrieve the storage class.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get a specific StorageClass',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/kubernetes/:id/storage_classes/:name/default',
    describeRoute({
      description:
        'Set the specified StorageClass as the cluster default, removing default from any other.\n**Access policy**: Authenticated user.',
      operationId: 'SetDefaultKubernetesStorageClass',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Invalid request payload.' },
        '403': { description: 'Unauthorized access or operation not allowed.' },
        '500': {
          description: 'Server error occurred while attempting to set default storage class.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Set a StorageClass as default',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kubernetes/:id/storage_classes/delete',
    describeRoute({
      description:
        'Delete the provided list of StorageClasses.\n**Access policy**: Authenticated user.',
      operationId: 'DeleteKubernetesStorageClasses',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Invalid request payload.' },
        '403': { description: 'Unauthorized access or operation not allowed.' },
        '500': { description: 'Server error occurred while attempting to delete storage classes.' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Delete StorageClasses',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/version',
    describeRoute({
      description:
        "Get the Kubernetes cluster version (major, minor, gitVersion, ...)\nas reported by the cluster's discovery API, augmented with capability\nflags Portainer uses to gate UI features (e.g. supportsPodRestart).\n**Access policy**: Authenticated user.",
      operationId: 'GetKubernetesVersion',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(KubernetesKubernetesVersionResponseSchema),
              ),
            },
          },
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': {
          description: 'Server error occurred while attempting to retrieve the cluster version.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get the Kubernetes cluster version and Portainer-relevant capabilities',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/volumes',
    describeRoute({
      description:
        'Get a list of all kubernetes volumes within the given environment (Endpoint). The Endpoint ID must be a valid Portainer environment identifier.\n**Access policy**: Authenticated user.',
      operationId: 'GetAllKubernetesVolumes',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, KubernetesK8sVolumeInfoSchema),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '403': { description: 'Unauthorized access or operation not allowed.' },
        '500': {
          description: 'Server error occurred while attempting to retrieve kubernetes volumes.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get Kubernetes volumes within the given Portainer environment',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          withApplications: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/volumes/:namespace/:volume',
    describeRoute({
      description:
        'Get a Kubernetes volume within the given environment (Endpoint). The Endpoint ID must be a valid Portainer environment identifier.\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesVolume',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KubernetesK8sVolumeInfoSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get a Kubernetes volume within the given Portainer environment',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          namespace: Schema.String,
          volume: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/:id/volumes/count',
    describeRoute({
      description:
        "Get the total number of kubernetes volumes within the given environment (Endpoint). The total count depends on the user's role and permissions. The Endpoint ID must be a valid Portainer environment identifier.\n**Access policy**: Authenticated user.",
      operationId: 'getAllKubernetesVolumesCount',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
            },
          },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '403': { description: 'Unauthorized access or operation not allowed.' },
        '500': {
          description:
            'Server error occurred while attempting to retrieve kubernetes volumes count.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Get the total number of kubernetes volumes within the given Portainer environment.',
      tags: ['kubernetes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kubernetes/config',
    describeRoute({
      description:
        'Generate a kubeconfig file that allows a client to communicate with the Kubernetes API server\n**Access policy**: Authenticated user.',
      operationId: 'GetKubernetesConfig',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: {} }, ' application/yaml': { schema: {} } },
        },
        '400': {
          description:
            'Invalid request payload, such as missing required fields or fields not meeting validation criteria.',
        },
        '401': {
          description:
            'Unauthorized access - the user is not authenticated or does not have the necessary permissions. Ensure that you have provided a valid API key or JWT token, and that you have the required permissions.',
        },
        '403': {
          description:
            'Permission denied - the user is authenticated but does not have the necessary permissions to access the requested resource or perform the specified operation. Check your user roles and permissions.',
        },
        '404': { description: 'Unable to find an environment with the specified identifier.' },
        '500': {
          description: 'Server error occurred while attempting to generate the kubeconfig file.',
        },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: 'Generate a kubeconfig file',
      tags: ['kubernetes'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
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
              ),
            ),
          ),
          excludeIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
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
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
