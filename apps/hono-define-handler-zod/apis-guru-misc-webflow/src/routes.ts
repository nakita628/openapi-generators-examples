import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AppClientSchema = z.strictObject({
  appClientId: z.string().regex(/^las:app-client:[a-z0-9-_]+$/),
  callbackUrls: z.array(z.string().regex(/^http:\/\/localhost.*|^https:\/\/.*/)).nullable(),
  clientId: z.string(),
  clientSecret: z.string().exactOptional(),
  createdBy: z.string().max(4096).nullable(),
  createdTime: z
    .string()
    .regex(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    )
    .nullable(),
  defaultLoginUrl: z
    .string()
    .regex(/^http:\/\/localhost.*|^https:\/\/.*/)
    .nullable(),
  description: z.string().max(4096).nullable(),
  hasSecret: z.boolean(),
  loginUrls: z.array(z.string().regex(/^http:\/\/localhost.*|^https:\/\/.*/)).nullable(),
  logoutUrls: z.array(z.string().regex(/^http:\/\/localhost.*|^https:\/\/.*/)).nullable(),
  name: z.string().max(4096).nullable(),
  updatedBy: z.string().max(4096).nullable(),
  updatedTime: z
    .string()
    .regex(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    )
    .nullable(),
})

export type AppClient = z.infer<typeof AppClientSchema>

export const AppClientsSchema = z.strictObject({
  appClients: z.array(
    z.strictObject({
      appClientId: z.string().regex(/^las:app-client:[a-z0-9-_]+$/),
      callbackUrls: z.array(z.string().regex(/^http:\/\/localhost.*|^https:\/\/.*/)).nullable(),
      clientId: z.string(),
      clientSecret: z.string().exactOptional(),
      createdBy: z.string().max(4096).nullable(),
      createdTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable(),
      defaultLoginUrl: z
        .string()
        .regex(/^http:\/\/localhost.*|^https:\/\/.*/)
        .nullable(),
      description: z.string().max(4096).nullable(),
      hasSecret: z.boolean(),
      loginUrls: z.array(z.string().regex(/^http:\/\/localhost.*|^https:\/\/.*/)).nullable(),
      logoutUrls: z.array(z.string().regex(/^http:\/\/localhost.*|^https:\/\/.*/)).nullable(),
      name: z.string().max(4096).nullable(),
      updatedBy: z.string().max(4096).nullable(),
      updatedTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable(),
    }),
  ),
  nextToken: z.string().max(4096).nullable(),
})

export type AppClients = z.infer<typeof AppClientsSchema>

export const AssetSchema = z.strictObject({
  assetId: z.string().regex(/^las:asset:[a-f0-9]{32}$/),
  content: z.string().min(1).exactOptional(),
  contentMD5: z.string().max(4096).nullable(),
  createdBy: z.string().max(4096).nullable(),
  createdTime: z
    .string()
    .regex(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    )
    .nullable(),
  description: z.string().max(4096).nullable(),
  name: z.string().max(4096).nullable(),
  updatedBy: z.string().max(4096).nullable(),
  updatedTime: z
    .string()
    .regex(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    )
    .nullable(),
})

export type Asset = z.infer<typeof AssetSchema>

export const AssetsSchema = z.strictObject({
  assets: z.array(
    z.strictObject({
      assetId: z.string().regex(/^las:asset:[a-f0-9]{32}$/),
      content: z.string().min(1).exactOptional(),
      contentMD5: z.string().max(4096).nullable(),
      createdBy: z.string().max(4096).nullable(),
      createdTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable(),
      description: z.string().max(4096).nullable(),
      name: z.string().max(4096).nullable(),
      updatedBy: z.string().max(4096).nullable(),
      updatedTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable(),
    }),
  ),
  nextToken: z.string().max(4096).nullable(),
})

export type Assets = z.infer<typeof AssetsSchema>

export const DataBundleSchema = z.strictObject({
  createdBy: z.string().max(4096).nullable(),
  createdTime: z
    .string()
    .regex(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    )
    .nullable(),
  dataBundleId: z.string().regex(/^las:model-data-bundle:[a-f0-9]{32}$/),
  datasets: z.array(
    z.strictObject({
      containsPersonallyIdentifiableInformation: z.boolean(),
      createdBy: z.string().max(4096).nullable().exactOptional(),
      createdTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable()
        .exactOptional(),
      datasetId: z.string().regex(/^las:dataset:[a-f0-9]{32}$/),
      description: z.string().max(4096).nullable(),
      groundTruthSummary: z.object({}).exactOptional(),
      metadata: z.object({}).nullable().exactOptional(),
      name: z.string().max(4096).nullable().exactOptional(),
      numberOfDocuments: z.int().min(0),
      retentionInDays: z.int().min(0).max(1825),
      storageLocation: z.literal('EU'),
      updatedBy: z.string().max(4096).nullable().exactOptional(),
      updatedTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable()
        .exactOptional(),
      version: z.int().min(0),
    }),
  ),
  description: z.string().max(4096).nullable(),
  modelId: z.string().regex(/^las:model:[a-z0-9-_]+$/),
  name: z.string().max(4096).nullable(),
  retentionInDays: z.int().min(1).exactOptional(),
  status: z.enum(['running', 'succeeded', 'failed']),
  summary: z.object({}).nullable(),
  updatedBy: z.string().max(4096).nullable(),
  updatedTime: z
    .string()
    .regex(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    )
    .nullable(),
})

export type DataBundle = z.infer<typeof DataBundleSchema>

export const DataBundlesSchema = z.strictObject({
  dataBundles: z.array(
    z.strictObject({
      createdBy: z.string().max(4096).nullable(),
      createdTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable(),
      dataBundleId: z.string().regex(/^las:model-data-bundle:[a-f0-9]{32}$/),
      datasets: z.array(
        z.strictObject({
          containsPersonallyIdentifiableInformation: z.boolean(),
          createdBy: z.string().max(4096).nullable().exactOptional(),
          createdTime: z
            .string()
            .regex(
              /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
            )
            .nullable()
            .exactOptional(),
          datasetId: z.string().regex(/^las:dataset:[a-f0-9]{32}$/),
          description: z.string().max(4096).nullable(),
          groundTruthSummary: z.object({}).exactOptional(),
          metadata: z.object({}).nullable().exactOptional(),
          name: z.string().max(4096).nullable().exactOptional(),
          numberOfDocuments: z.int().min(0),
          retentionInDays: z.int().min(0).max(1825),
          storageLocation: z.literal('EU'),
          updatedBy: z.string().max(4096).nullable().exactOptional(),
          updatedTime: z
            .string()
            .regex(
              /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
            )
            .nullable()
            .exactOptional(),
          version: z.int().min(0),
        }),
      ),
      description: z.string().max(4096).nullable(),
      modelId: z.string().regex(/^las:model:[a-z0-9-_]+$/),
      name: z.string().max(4096).nullable(),
      retentionInDays: z.int().min(1).exactOptional(),
      status: z.enum(['running', 'succeeded', 'failed']),
      summary: z.object({}).nullable(),
      updatedBy: z.string().max(4096).nullable(),
      updatedTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable(),
    }),
  ),
  nextToken: z.string().max(4096).nullable(),
  status: z.array(z.enum(['running', 'succeeded', 'failed'])).exactOptional(),
})

export type DataBundles = z.infer<typeof DataBundlesSchema>

export const DatasetSchema = z.strictObject({
  containsPersonallyIdentifiableInformation: z.boolean(),
  createdBy: z.string().max(4096).nullable(),
  createdTime: z
    .string()
    .regex(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    )
    .nullable(),
  datasetId: z.string().regex(/^las:dataset:[a-f0-9]{32}$/),
  description: z.string().max(4096).nullable(),
  groundTruthSummary: z.object({}),
  metadata: z.object({}).nullable(),
  name: z.string().max(4096).nullable().exactOptional(),
  numberOfDocuments: z.int().min(0),
  retentionInDays: z.int().min(0).max(1825),
  storageLocation: z.literal('EU'),
  updatedBy: z.string().max(4096).nullable(),
  updatedTime: z
    .string()
    .regex(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    )
    .nullable(),
  version: z.int().min(0),
})

export type Dataset = z.infer<typeof DatasetSchema>

export const DatasetsSchema = z.strictObject({
  datasets: z.array(
    z.strictObject({
      containsPersonallyIdentifiableInformation: z.boolean(),
      createdBy: z.string().max(4096).nullable(),
      createdTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable(),
      datasetId: z.string().regex(/^las:dataset:[a-f0-9]{32}$/),
      description: z.string().max(4096).nullable(),
      groundTruthSummary: z.object({}),
      metadata: z.object({}).nullable(),
      name: z.string().max(4096).nullable().exactOptional(),
      numberOfDocuments: z.int().min(0),
      retentionInDays: z.int().min(0).max(1825),
      storageLocation: z.literal('EU'),
      updatedBy: z.string().max(4096).nullable(),
      updatedTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable(),
      version: z.int().min(0),
    }),
  ),
  nextToken: z.string().max(4096).nullable(),
})

export type Datasets = z.infer<typeof DatasetsSchema>

export const DeploymentEnvironmentSchema = z.strictObject({
  deploymentEnvironmentId: z
    .string()
    .regex(/^las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/),
  description: z.string().max(4096).nullable(),
  modelDeploymentUnits: z.int().min(0),
  name: z.string().max(4096).nullable(),
  organizationId: z
    .string()
    .regex(/^las:organization:[a-z0-9-_]+$/)
    .nullable(),
  status: z.enum(['available', 'unavailable']),
})

export type DeploymentEnvironment = z.infer<typeof DeploymentEnvironmentSchema>

export const DeploymentEnvironmentsSchema = z.strictObject({
  deploymentEnvironments: z.array(
    z.strictObject({
      deploymentEnvironmentId: z
        .string()
        .regex(/^las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/),
      description: z.string().max(4096).nullable(),
      modelDeploymentUnits: z.int().min(0),
      name: z.string().max(4096).nullable(),
      organizationId: z
        .string()
        .regex(/^las:organization:[a-z0-9-_]+$/)
        .nullable(),
      status: z.enum(['available', 'unavailable']),
    }),
  ),
  nextToken: z.string().max(4096).nullable(),
})

export type DeploymentEnvironments = z.infer<typeof DeploymentEnvironmentsSchema>

type GroundTruthListType =
  | {
      label: string
      value: string | ({ [key: string]: unknown } | null) | boolean | number | GroundTruthListType
    }[]
  | {
      label: string
      value: string | ({ [key: string]: unknown } | null) | boolean | number | GroundTruthListType
    }[][]

export const GroundTruthListSchema: z.ZodType<GroundTruthListType> = z.union([
  z.array(
    z.strictObject({
      label: z
        .string()
        .regex(/^[0-9A-Za-z-_]+$/)
        .min(1)
        .max(36),
      value: z.union([
        z.string().min(0).max(512),
        z.any().nullable(),
        z.boolean(),
        z.number(),
        z.lazy(() => GroundTruthListSchema),
      ]),
    }),
  ),
  z.array(
    z.array(
      z.strictObject({
        label: z
          .string()
          .regex(/^[0-9A-Za-z-_]+$/)
          .min(1)
          .max(36),
        value: z.union([
          z.string().min(0).max(512),
          z.any().nullable(),
          z.boolean(),
          z.number(),
          z.lazy(() => GroundTruthListSchema),
        ]),
      }),
    ),
  ),
])

export type GroundTruthList = z.infer<typeof GroundTruthListSchema>

export const DocumentSchema = z.strictObject({
  consentId: z
    .string()
    .regex(/^las:consent:[a-f0-9]{32}$/)
    .exactOptional(),
  content: z.string().min(1).exactOptional(),
  contentMD5: z.string().max(4096).nullable(),
  contentType: z.enum(['application/pdf', 'image/jpeg', 'image/png', 'image/tiff']),
  createdBy: z.string().max(4096).nullable(),
  createdTime: z
    .string()
    .regex(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    )
    .nullable(),
  datasetId: z
    .string()
    .regex(/^las:dataset:[a-f0-9]{32}$/)
    .exactOptional(),
  description: z.string().max(4096).nullable(),
  documentId: z.string().regex(/^las:document:[a-f0-9]{32}$/),
  groundTruth: z
    .array(
      z.strictObject({
        label: z
          .string()
          .regex(/^[0-9A-Za-z-_]+$/)
          .min(1)
          .max(36),
        value: z.union([
          z.string().min(0).max(512).nullable(),
          z.boolean().nullable(),
          z.number().nullable(),
          GroundTruthListSchema.nullable(),
        ]),
      }),
    )
    .exactOptional(),
  metadata: z.object({}).nullable(),
  name: z.string().max(4096).nullable(),
  retentionInDays: z.int().min(1),
  updatedBy: z.string().max(4096).nullable(),
  updatedTime: z
    .string()
    .regex(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    )
    .nullable(),
})

export type Document = z.infer<typeof DocumentSchema>

export const DocumentsSchema = z.strictObject({
  consentId: z.array(z.string().regex(/^las:consent:[a-f0-9]{32}$/)).exactOptional(),
  datasetId: z.array(z.string().regex(/^las:dataset:[a-f0-9]{32}$/)).exactOptional(),
  documents: z.array(
    z.strictObject({
      consentId: z
        .string()
        .regex(/^las:consent:[a-f0-9]{32}$/)
        .exactOptional(),
      content: z.string().min(1).exactOptional(),
      contentMD5: z.string().max(4096).nullable(),
      contentType: z.enum(['application/pdf', 'image/jpeg', 'image/png', 'image/tiff']),
      createdBy: z.string().max(4096).nullable(),
      createdTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable(),
      datasetId: z
        .string()
        .regex(/^las:dataset:[a-f0-9]{32}$/)
        .exactOptional(),
      description: z.string().max(4096).nullable(),
      documentId: z.string().regex(/^las:document:[a-f0-9]{32}$/),
      groundTruth: z
        .array(
          z.strictObject({
            label: z
              .string()
              .regex(/^[0-9A-Za-z-_]+$/)
              .min(1)
              .max(36),
            value: z.union([
              z.string().min(0).max(512).nullable(),
              z.boolean().nullable(),
              z.number().nullable(),
              GroundTruthListSchema.nullable(),
            ]),
          }),
        )
        .exactOptional(),
      metadata: z.object({}).nullable(),
      name: z.string().max(4096).nullable(),
      retentionInDays: z.int().min(1),
      updatedBy: z.string().max(4096).nullable(),
      updatedTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable(),
    }),
  ),
  nextToken: z.string().max(4096).nullable(),
  order: z.enum(['ascending', 'descending']).exactOptional(),
  sortBy: z.literal('createdTime').exactOptional(),
})

export type Documents = z.infer<typeof DocumentsSchema>

export const EmptySchema = z.object({})

export type Empty = z.infer<typeof EmptySchema>

export const ErrorSchema = z.object({ message: z.string().exactOptional() })

export type Error = z.infer<typeof ErrorSchema>

export const LogSchema = z.strictObject({
  events: z.array(z.object({})).exactOptional(),
  logId: z.string().regex(/^las:log:[a-f0-9]{32}$/),
  startTime: z
    .string()
    .regex(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    )
    .nullable(),
  transitionExecutionId: z
    .string()
    .regex(/^las:transition-execution:[a-f0-9]{32}$/)
    .nullable(),
  transitionId: z
    .union([
      z.string().regex(/^las:transition:[a-f0-9]{32}$/),
      z.string().regex(/^las:transition:commons-[0-9A-Za-z-]+$/),
    ])
    .nullable(),
  workflowExecutionId: z
    .string()
    .regex(/^las:workflow-execution:[a-f0-9]{32}$/)
    .nullable(),
  workflowId: z
    .string()
    .regex(/^las:workflow:[a-f0-9]{32}$/)
    .nullable(),
})

export type Log = z.infer<typeof LogSchema>

export const LogsSchema = z.strictObject({
  logs: z.array(
    z.strictObject({
      events: z.array(z.object({})).exactOptional(),
      logId: z.string().regex(/^las:log:[a-f0-9]{32}$/),
      startTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable(),
      transitionExecutionId: z
        .string()
        .regex(/^las:transition-execution:[a-f0-9]{32}$/)
        .nullable(),
      transitionId: z
        .union([
          z.string().regex(/^las:transition:[a-f0-9]{32}$/),
          z.string().regex(/^las:transition:commons-[0-9A-Za-z-]+$/),
        ])
        .nullable(),
      workflowExecutionId: z
        .string()
        .regex(/^las:workflow-execution:[a-f0-9]{32}$/)
        .nullable(),
      workflowId: z
        .string()
        .regex(/^las:workflow:[a-f0-9]{32}$/)
        .nullable(),
    }),
  ),
  nextToken: z.string().max(4096).nullable(),
  order: z.enum(['ascending', 'descending']).exactOptional(),
  transitionExecutionId: z
    .string()
    .regex(/^las:transition-execution:[a-f0-9]{32}$/)
    .exactOptional(),
  transitionId: z
    .union([
      z.string().regex(/^las:transition:[a-f0-9]{32}$/),
      z.string().regex(/^las:transition:commons-[0-9A-Za-z-]+$/),
    ])
    .exactOptional(),
  workflowExecutionId: z
    .string()
    .regex(/^las:workflow-execution:[a-f0-9]{32}$/)
    .exactOptional(),
  workflowId: z
    .string()
    .regex(/^las:workflow:[a-f0-9]{32}$/)
    .exactOptional(),
})

export type Logs = z.infer<typeof LogsSchema>

export const ModelSchema = z.strictObject({
  createdBy: z.string().max(4096).nullable(),
  createdTime: z
    .string()
    .regex(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    )
    .nullable(),
  description: z.string().max(4096).nullable(),
  fieldConfig: z
    .record(
      z.string(),
      z.xor([
        z.object({
          description: z.string().max(4096).nullable().exactOptional(),
          enum: z
            .array(
              z
                .string()
                .regex(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/)
                .min(1)
                .max(512),
            )
            .min(1)
            .max(500)
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          maxLength: z.int().min(1).max(512).exactOptional(),
          type: z.enum(['amount', 'date', 'digits', 'enum', 'numeric', 'string']),
        }),
        z.object({
          fields: z.record(
            z.string(),
            z.object({
              description: z.string().max(4096).nullable().exactOptional(),
              enum: z
                .array(
                  z
                    .string()
                    .regex(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/)
                    .min(1)
                    .max(512),
                )
                .min(1)
                .max(500)
                .refine((val) => new Set(val).size === val.length)
                .exactOptional(),
              maxLength: z.int().min(1).max(512).exactOptional(),
              type: z.enum(['amount', 'date', 'digits', 'enum', 'numeric', 'string']),
            }),
          ),
          type: z.literal('lines'),
        }),
      ]),
    )
    .nullable(),
  height: z.int().min(97).max(1921),
  metadata: z.object({}).nullable(),
  modelId: z.string().regex(/^las:model:[a-z0-9-_]+$/),
  name: z.string().max(4096).nullable(),
  numberOfDataBundles: z.int().min(0),
  numberOfRunningTrainings: z.int().min(0),
  organizationId: z.string().regex(/^las:organization:[a-z0-9-_]+$/),
  postprocessConfig: z
    .xor([
      z.strictObject({ strategy: z.literal('BEST_FIRST') }),
      z.strictObject({
        parameters: z.object({ collapse: z.boolean().exactOptional(), n: z.int().min(1).max(3) }),
        strategy: z.literal('BEST_N_PAGES'),
      }),
    ])
    .exactOptional(),
  preprocessConfig: z.strictObject({
    autoRotate: z.boolean(),
    imageQuality: z.enum(['LOW', 'HIGH']),
    maxPages: z.int().min(1).max(3),
  }),
  status: z.enum(['active', 'inactive']),
  trainingId: z
    .string()
    .regex(/^las:model-training:[a-f0-9]{32}$/)
    .nullable(),
  updatedBy: z.string().max(4096).nullable(),
  updatedTime: z
    .string()
    .regex(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    )
    .nullable(),
  width: z.int().min(97).max(1921),
})

export type Model = z.infer<typeof ModelSchema>

export const ModelsSchema = z.strictObject({
  models: z.array(
    z.strictObject({
      createdBy: z.string().max(4096).nullable(),
      createdTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable(),
      description: z.string().max(4096).nullable(),
      fieldConfig: z
        .record(
          z.string(),
          z.xor([
            z.object({
              description: z.string().max(4096).nullable().exactOptional(),
              enum: z
                .array(
                  z
                    .string()
                    .regex(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/)
                    .min(1)
                    .max(512),
                )
                .min(1)
                .max(500)
                .refine((val) => new Set(val).size === val.length)
                .exactOptional(),
              maxLength: z.int().min(1).max(512).exactOptional(),
              type: z.enum(['amount', 'date', 'digits', 'enum', 'numeric', 'string']),
            }),
            z.object({
              fields: z.record(
                z.string(),
                z.object({
                  description: z.string().max(4096).nullable().exactOptional(),
                  enum: z
                    .array(
                      z
                        .string()
                        .regex(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/)
                        .min(1)
                        .max(512),
                    )
                    .min(1)
                    .max(500)
                    .refine((val) => new Set(val).size === val.length)
                    .exactOptional(),
                  maxLength: z.int().min(1).max(512).exactOptional(),
                  type: z.enum(['amount', 'date', 'digits', 'enum', 'numeric', 'string']),
                }),
              ),
              type: z.literal('lines'),
            }),
          ]),
        )
        .nullable(),
      height: z.int().min(97).max(1921),
      metadata: z.object({}).nullable(),
      modelId: z.string().regex(/^las:model:[a-z0-9-_]+$/),
      name: z.string().max(4096).nullable(),
      numberOfDataBundles: z.int().min(0),
      numberOfRunningTrainings: z.int().min(0),
      organizationId: z.string().regex(/^las:organization:[a-z0-9-_]+$/),
      postprocessConfig: z
        .xor([
          z.strictObject({ strategy: z.literal('BEST_FIRST') }),
          z.strictObject({
            parameters: z.object({
              collapse: z.boolean().exactOptional(),
              n: z.int().min(1).max(3),
            }),
            strategy: z.literal('BEST_N_PAGES'),
          }),
        ])
        .exactOptional(),
      preprocessConfig: z.strictObject({
        autoRotate: z.boolean(),
        imageQuality: z.enum(['LOW', 'HIGH']),
        maxPages: z.int().min(1).max(3),
      }),
      status: z.enum(['active', 'inactive']),
      trainingId: z
        .string()
        .regex(/^las:model-training:[a-f0-9]{32}$/)
        .nullable(),
      updatedBy: z.string().max(4096).nullable(),
      updatedTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable(),
      width: z.int().min(97).max(1921),
    }),
  ),
  nextToken: z.string().max(4096).nullable(),
})

export type Models = z.infer<typeof ModelsSchema>

export const OrganizationSchema = z.strictObject({
  clientId: z
    .string()
    .regex(/^[0-9a-z]+$/)
    .nullable()
    .exactOptional(),
  deploymentsAllowed: z.object({}).exactOptional(),
  deploymentsCreated: z.object({}).exactOptional(),
  description: z.string().max(4096).nullable(),
  documentRetentionInDays: z.int().min(1),
  monthlyNumberOfActiveModelsUsed: z.int().min(0),
  monthlyNumberOfDataBundlesAllowed: z.int().min(0),
  monthlyNumberOfDataBundlesCreated: z.int().min(0),
  monthlyNumberOfDocumentsAllowed: z.int().min(0),
  monthlyNumberOfDocumentsCreated: z.int().min(0),
  monthlyNumberOfFieldPredictionsUsed: z.int().min(0),
  monthlyNumberOfGpuHoursUsed: z.number().min(0),
  monthlyNumberOfModelDeploymentUnitsUsed: z.int().min(0).exactOptional(),
  monthlyNumberOfPredictionsAllowed: z.int().min(0),
  monthlyNumberOfPredictionsCreated: z.int().min(0),
  monthlyNumberOfTrainingsAllowed: z.int().min(0),
  monthlyNumberOfTrainingsCreated: z.int().min(0),
  monthlyNumberOfTransitionExecutionsAllowed: z.int().min(0),
  monthlyNumberOfTransitionExecutionsCreated: z.int().min(0),
  monthlyNumberOfWorkflowExecutionsAllowed: z.int().min(0),
  monthlyNumberOfWorkflowExecutionsCreated: z.int().min(0),
  monthlyUsageSummary: z.object({}),
  name: z.string().max(4096).nullable(),
  numberOfAppClientsAllowed: z.int().min(0),
  numberOfAppClientsCreated: z.int().min(0),
  numberOfAssetsAllowed: z.int().min(0),
  numberOfAssetsCreated: z.int().min(0),
  numberOfDatasetsAllowed: z.int().min(0).exactOptional(),
  numberOfDatasetsCreated: z.int().min(0).exactOptional(),
  numberOfModelsAllowed: z.int().min(0),
  numberOfModelsCreated: z.int().min(0),
  numberOfSecretsAllowed: z.int().min(0),
  numberOfSecretsCreated: z.int().min(0),
  numberOfTransitionsAllowed: z.int().min(0),
  numberOfTransitionsCreated: z.int().min(0),
  numberOfUsersAllowed: z.int().min(0),
  numberOfUsersCreated: z.int().min(0),
  numberOfWorkflowsAllowed: z.int().min(0),
  numberOfWorkflowsCreated: z.int().min(0),
  organizationId: z.string().regex(/^las:organization:[a-z0-9-_]+$/),
  paymentMethodId: z
    .string()
    .regex(/^las:payment-method:[a-f0-9]{32}$/)
    .nullable(),
  planId: z
    .string()
    .regex(/^(|las:organization:[a-z0-9-_]+\/)las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/)
    .nullable(),
  updatedBy: z.string().max(4096).nullable(),
  updatedTime: z
    .string()
    .regex(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    )
    .nullable(),
})

export type Organization = z.infer<typeof OrganizationSchema>

export const OrganizationsSchema = z.strictObject({
  nextToken: z.string().max(4096).nullable(),
  organizations: z.array(
    z.strictObject({
      clientId: z
        .string()
        .regex(/^[0-9a-z]+$/)
        .nullable()
        .exactOptional(),
      deploymentsAllowed: z.object({}).exactOptional(),
      deploymentsCreated: z.object({}).exactOptional(),
      description: z.string().max(4096).nullable(),
      documentRetentionInDays: z.int().min(1),
      monthlyNumberOfActiveModelsUsed: z.int().min(0),
      monthlyNumberOfDataBundlesAllowed: z.int().min(0),
      monthlyNumberOfDataBundlesCreated: z.int().min(0),
      monthlyNumberOfDocumentsAllowed: z.int().min(0),
      monthlyNumberOfDocumentsCreated: z.int().min(0),
      monthlyNumberOfFieldPredictionsUsed: z.int().min(0),
      monthlyNumberOfGpuHoursUsed: z.number().min(0),
      monthlyNumberOfModelDeploymentUnitsUsed: z.int().min(0).exactOptional(),
      monthlyNumberOfPredictionsAllowed: z.int().min(0),
      monthlyNumberOfPredictionsCreated: z.int().min(0),
      monthlyNumberOfTrainingsAllowed: z.int().min(0),
      monthlyNumberOfTrainingsCreated: z.int().min(0),
      monthlyNumberOfTransitionExecutionsAllowed: z.int().min(0),
      monthlyNumberOfTransitionExecutionsCreated: z.int().min(0),
      monthlyNumberOfWorkflowExecutionsAllowed: z.int().min(0),
      monthlyNumberOfWorkflowExecutionsCreated: z.int().min(0),
      monthlyUsageSummary: z.object({}),
      name: z.string().max(4096).nullable(),
      numberOfAppClientsAllowed: z.int().min(0),
      numberOfAppClientsCreated: z.int().min(0),
      numberOfAssetsAllowed: z.int().min(0),
      numberOfAssetsCreated: z.int().min(0),
      numberOfDatasetsAllowed: z.int().min(0).exactOptional(),
      numberOfDatasetsCreated: z.int().min(0).exactOptional(),
      numberOfModelsAllowed: z.int().min(0),
      numberOfModelsCreated: z.int().min(0),
      numberOfSecretsAllowed: z.int().min(0),
      numberOfSecretsCreated: z.int().min(0),
      numberOfTransitionsAllowed: z.int().min(0),
      numberOfTransitionsCreated: z.int().min(0),
      numberOfUsersAllowed: z.int().min(0),
      numberOfUsersCreated: z.int().min(0),
      numberOfWorkflowsAllowed: z.int().min(0),
      numberOfWorkflowsCreated: z.int().min(0),
      organizationId: z.string().regex(/^las:organization:[a-z0-9-_]+$/),
      paymentMethodId: z
        .string()
        .regex(/^las:payment-method:[a-f0-9]{32}$/)
        .nullable(),
      planId: z
        .string()
        .regex(/^(|las:organization:[a-z0-9-_]+\/)las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/)
        .nullable(),
      updatedBy: z.string().max(4096).nullable(),
      updatedTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable(),
    }),
  ),
})

export type Organizations = z.infer<typeof OrganizationsSchema>

export const PatchAppClientIdSchema = z
  .strictObject({
    defaultLoginUrl: z
      .string()
      .regex(/^http:\/\/localhost.*|^https:\/\/.*/)
      .exactOptional(),
    description: z.string().max(4096).nullable().exactOptional(),
    loginUrls: z.array(z.string().regex(/^http:\/\/localhost.*|^https:\/\/.*/)).exactOptional(),
    name: z.string().max(4096).nullable().exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type PatchAppClientId = z.infer<typeof PatchAppClientIdSchema>

export const PatchAssetIdSchema = z
  .strictObject({
    content: z.string().min(1).exactOptional(),
    description: z.string().max(4096).nullable().exactOptional(),
    name: z.string().max(4096).nullable().exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type PatchAssetId = z.infer<typeof PatchAssetIdSchema>

export const PatchDataBundleIdSchema = z
  .strictObject({
    description: z.string().max(4096).nullable().exactOptional(),
    name: z.string().max(4096).nullable().exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type PatchDataBundleId = z.infer<typeof PatchDataBundleIdSchema>

export const PatchDatasetIdSchema = z
  .strictObject({
    containsPersonallyIdentifiableInformation: z.boolean().exactOptional(),
    description: z.string().max(4096).nullable().exactOptional(),
    metadata: z.object({}).exactOptional(),
    name: z.string().max(4096).nullable().exactOptional(),
    retentionInDays: z.int().min(1).exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type PatchDatasetId = z.infer<typeof PatchDatasetIdSchema>

export const PatchDocumentIdSchema = z
  .strictObject({
    datasetId: z
      .string()
      .regex(/^las:dataset:[a-f0-9]{32}$/)
      .exactOptional(),
    description: z.string().max(4096).nullable().exactOptional(),
    groundTruth: z
      .array(
        z.strictObject({
          label: z
            .string()
            .regex(/^[0-9A-Za-z-_]+$/)
            .min(1)
            .max(36),
          value: z.union([
            z.string().min(0).max(512).nullable(),
            z.boolean().nullable(),
            z.number().nullable(),
            GroundTruthListSchema.nullable(),
          ]),
        }),
      )
      .nullable()
      .exactOptional(),
    metadata: z.object({}).exactOptional(),
    name: z.string().max(4096).nullable().exactOptional(),
    retentionInDays: z.int().min(1).exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type PatchDocumentId = z.infer<typeof PatchDocumentIdSchema>

export const PatchModelIdSchema = z
  .strictObject({
    description: z.string().max(4096).nullable().exactOptional(),
    fieldConfig: z
      .record(
        z.string(),
        z.xor([
          z.object({
            description: z.string().max(4096).nullable().exactOptional(),
            enum: z
              .array(
                z
                  .string()
                  .regex(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/)
                  .min(1)
                  .max(512),
              )
              .min(1)
              .max(500)
              .refine((val) => new Set(val).size === val.length)
              .exactOptional(),
            maxLength: z.int().min(1).max(512).exactOptional(),
            type: z.enum(['amount', 'date', 'digits', 'enum', 'numeric', 'string']),
          }),
          z.object({
            fields: z.record(
              z.string(),
              z.object({
                description: z.string().max(4096).nullable().exactOptional(),
                enum: z
                  .array(
                    z
                      .string()
                      .regex(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/)
                      .min(1)
                      .max(512),
                  )
                  .min(1)
                  .max(500)
                  .refine((val) => new Set(val).size === val.length)
                  .exactOptional(),
                maxLength: z.int().min(1).max(512).exactOptional(),
                type: z.enum(['amount', 'date', 'digits', 'enum', 'numeric', 'string']),
              }),
            ),
            type: z.literal('lines'),
          }),
        ]),
      )
      .exactOptional(),
    height: z.int().min(97).max(1921).exactOptional(),
    metadata: z.object({}).exactOptional(),
    name: z.string().max(4096).nullable().exactOptional(),
    postprocessConfig: z
      .xor([
        z.strictObject({ strategy: z.literal('BEST_FIRST') }),
        z.strictObject({
          parameters: z.object({ collapse: z.boolean().exactOptional(), n: z.int().min(1).max(3) }),
          strategy: z.literal('BEST_N_PAGES'),
        }),
      ])
      .exactOptional(),
    preprocessConfig: z
      .strictObject({
        autoRotate: z.boolean(),
        imageQuality: z.enum(['LOW', 'HIGH']),
        maxPages: z.int().min(1).max(3),
      })
      .exactOptional(),
    trainingId: z
      .string()
      .regex(/^las:model-training:[a-f0-9]{32}$/)
      .nullable()
      .exactOptional(),
    width: z.int().min(97).max(1921).exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type PatchModelId = z.infer<typeof PatchModelIdSchema>

export const PatchOrganizationIdSchema = z
  .strictObject({
    description: z.string().max(4096).nullable().exactOptional(),
    name: z.string().max(4096).nullable().exactOptional(),
    paymentMethodId: z
      .string()
      .regex(/^las:payment-method:[a-f0-9]{32}$/)
      .exactOptional(),
    planId: z
      .string()
      .regex(/^(|las:organization:[a-z0-9-_]+\/)las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/)
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type PatchOrganizationId = z.infer<typeof PatchOrganizationIdSchema>

export const PatchPaymentMethodIdSchema = z
  .strictObject({
    description: z.string().max(4096).nullable().exactOptional(),
    name: z.string().max(4096).nullable().exactOptional(),
    stripeSetupIntentSecret: z.string().min(1).exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type PatchPaymentMethodId = z.infer<typeof PatchPaymentMethodIdSchema>

export const PatchSecretIdSchema = z
  .strictObject({
    data: z.object({}).exactOptional(),
    description: z.string().max(4096).nullable().exactOptional(),
    name: z.string().max(4096).nullable().exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type PatchSecretId = z.infer<typeof PatchSecretIdSchema>

export const PatchTrainingIdSchema = z
  .strictObject({
    deploymentEnvironmentId: z
      .string()
      .regex(
        /^(|las:organization:[a-z0-9-_]+\/)las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/,
      )
      .nullable()
      .exactOptional(),
    description: z.string().max(4096).nullable().exactOptional(),
    metadata: z.object({}).exactOptional(),
    name: z.string().max(4096).nullable().exactOptional(),
    status: z.literal('cancelled').exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type PatchTrainingId = z.infer<typeof PatchTrainingIdSchema>

export const PatchTransistionExecutionIdSchema = z.union([
  z.object({ status: z.literal('succeeded').exactOptional() }),
  z.object({ status: z.enum(['failed', 'rejected', 'retry']).exactOptional() }),
])

export type PatchTransistionExecutionId = z.infer<typeof PatchTransistionExecutionIdSchema>

export const PatchTransitionIdSchema = z
  .strictObject({
    assets: z
      .looseObject({
        jsRemoteComponent: z
          .string()
          .regex(/^las:asset:[a-f0-9]{32}$/)
          .exactOptional(),
      })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) =>
            ['jsRemoteComponent'].includes(key) ||
            z
              .string()
              .regex(/^las:asset:[a-f0-9]{32}$/)
              .safeParse(value).success,
        ),
      )
      .exactOptional(),
    description: z.string().max(4096).nullable().exactOptional(),
    environment: z.record(z.string(), z.string()).exactOptional(),
    environmentSecrets: z.array(z.string().regex(/^las:secret:[a-f0-9]{32}$/)).exactOptional(),
    inputJsonSchema: z.object({}).exactOptional(),
    name: z.string().max(4096).nullable().exactOptional(),
    outputJsonSchema: z.object({}).exactOptional(),
    parameters: z
      .union([
        z.strictObject({
          cpu: z.union([z.literal(256), z.literal(512), z.literal(1024)]).exactOptional(),
          environment: z.record(z.string(), z.string()).nullable().exactOptional(),
          environmentSecrets: z
            .array(z.string().regex(/^las:secret:[a-f0-9]{32}$/))
            .nullable()
            .exactOptional(),
          imageUrl: z.string().exactOptional(),
          memory: z
            .union([
              z.literal(512),
              z.literal(1024),
              z.literal(2048),
              z.literal(4096),
              z.literal(8192),
            ])
            .exactOptional(),
          secretId: z
            .string()
            .regex(/^las:secret:[a-f0-9]{32}$/)
            .nullable()
            .exactOptional(),
        }),
        z.strictObject({
          assets: z
            .looseObject({
              jsRemoteComponent: z
                .string()
                .regex(/^las:asset:[a-f0-9]{32}$/)
                .exactOptional(),
            })
            .refine((val) =>
              Object.entries(val).every(
                ([key, value]) =>
                  ['jsRemoteComponent'].includes(key) ||
                  z
                    .string()
                    .regex(/^las:asset:[a-f0-9]{32}$/)
                    .safeParse(value).success,
              ),
            )
            .exactOptional(),
        }),
      ])
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type PatchTransitionId = z.infer<typeof PatchTransitionIdSchema>

export const PatchUserIdSchema = z
  .strictObject({
    avatar: z.string().max(131072).nullable().exactOptional(),
    metadata: z.object({}).exactOptional(),
    name: z.string().max(4096).nullable().exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type PatchUserId = z.infer<typeof PatchUserIdSchema>

export const PatchWorkflowExecutionIdSchema = z.strictObject({
  nextTransitionId: z.union([
    z.string().regex(/^las:transition:[a-f0-9]{32}$/),
    z.string().regex(/^las:transition:commons-[0-9A-Za-z-]+$/),
  ]),
})

export type PatchWorkflowExecutionId = z.infer<typeof PatchWorkflowExecutionIdSchema>

export const PatchWorkflowIdSchema = z
  .strictObject({
    completedConfig: z
      .strictObject({
        environment: z.record(z.string(), z.string()).exactOptional(),
        environmentSecrets: z.array(z.string().regex(/^las:secret:[a-f0-9]{32}$/)).exactOptional(),
        imageUrl: z.string(),
        secretId: z
          .string()
          .regex(/^las:secret:[a-f0-9]{32}$/)
          .exactOptional(),
      })
      .exactOptional(),
    description: z.string().max(4096).nullable().exactOptional(),
    errorConfig: z
      .strictObject({
        email: z
          .string()
          .regex(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/)
          .exactOptional(),
        manualRetry: z.boolean().exactOptional(),
      })
      .exactOptional(),
    name: z.string().max(4096).nullable().exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type PatchWorkflowId = z.infer<typeof PatchWorkflowIdSchema>

export const PaymentMethodSchema = z.strictObject({
  createdBy: z.string().max(4096).nullable(),
  createdTime: z
    .string()
    .regex(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    )
    .nullable(),
  description: z.string().max(4096).nullable(),
  details: z.object({}).nullable(),
  name: z.string().max(4096).nullable(),
  paymentMethodId: z.string().regex(/^las:payment-method:[a-f0-9]{32}$/),
  stripePublishableKey: z.string().max(4096).nullable().exactOptional(),
  stripeSetupIntentSecret: z.string().max(4096).nullable().exactOptional(),
  updatedBy: z.string().max(4096).nullable(),
  updatedTime: z
    .string()
    .regex(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    )
    .nullable(),
})

export type PaymentMethod = z.infer<typeof PaymentMethodSchema>

export const PaymentMethodsSchema = z.strictObject({
  nextToken: z.string().max(4096).nullable(),
  paymentMethods: z.array(
    z.strictObject({
      createdBy: z.string().max(4096).nullable(),
      createdTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable(),
      description: z.string().max(4096).nullable(),
      details: z.object({}).nullable(),
      name: z.string().max(4096).nullable(),
      paymentMethodId: z.string().regex(/^las:payment-method:[a-f0-9]{32}$/),
      stripePublishableKey: z.string().max(4096).nullable().exactOptional(),
      stripeSetupIntentSecret: z.string().max(4096).nullable().exactOptional(),
      updatedBy: z.string().max(4096).nullable(),
      updatedTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable(),
    }),
  ),
})

export type PaymentMethods = z.infer<typeof PaymentMethodsSchema>

export const PlanSchema = z.strictObject({
  activeModels: z.object({}).nullable().exactOptional(),
  available: z.boolean(),
  currency: z.enum(['USD', 'EUR', 'NOK']),
  description: z.string().max(4096).nullable().exactOptional(),
  fieldPredictions: z.object({}).nullable().exactOptional(),
  gpuHours: z.object({}).nullable().exactOptional(),
  latest: z.int().min(1),
  license: z.object({}).nullable().exactOptional(),
  modelDeploymentUnits: z.object({}).nullable().exactOptional(),
  name: z.string().max(4096).nullable(),
  organizationId: z
    .string()
    .regex(/^las:organization:[a-z0-9-_]+$/)
    .nullable(),
  planId: z.string().regex(/^las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/),
})

export type Plan = z.infer<typeof PlanSchema>

export const PlansSchema = z.strictObject({
  nextToken: z.string().max(4096).nullable(),
  plans: z.array(
    z.strictObject({
      activeModels: z.object({}).nullable().exactOptional(),
      available: z.boolean(),
      currency: z.enum(['USD', 'EUR', 'NOK']),
      description: z.string().max(4096).nullable().exactOptional(),
      fieldPredictions: z.object({}).nullable().exactOptional(),
      gpuHours: z.object({}).nullable().exactOptional(),
      latest: z.int().min(1),
      license: z.object({}).nullable().exactOptional(),
      modelDeploymentUnits: z.object({}).nullable().exactOptional(),
      name: z.string().max(4096).nullable(),
      organizationId: z
        .string()
        .regex(/^las:organization:[a-z0-9-_]+$/)
        .nullable(),
      planId: z.string().regex(/^las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/),
    }),
  ),
})

export type Plans = z.infer<typeof PlansSchema>

export const PostAppClientsSchema = z.strictObject({
  callbackUrls: z.array(z.string().regex(/^http:\/\/localhost.*|^https:\/\/.*/)).exactOptional(),
  defaultLoginUrl: z
    .string()
    .regex(/^http:\/\/localhost.*|^https:\/\/.*/)
    .exactOptional(),
  description: z.string().max(4096).nullable().exactOptional(),
  generateSecret: z.boolean().default(true).exactOptional(),
  loginUrls: z.array(z.string().regex(/^http:\/\/localhost.*|^https:\/\/.*/)).exactOptional(),
  logoutUrls: z.array(z.string().regex(/^http:\/\/localhost.*|^https:\/\/.*/)).exactOptional(),
  name: z.string().max(4096).nullable().exactOptional(),
})

export type PostAppClients = z.infer<typeof PostAppClientsSchema>

export const PostAssetsSchema = z.strictObject({
  content: z.string().min(1).max(6250000),
  description: z.string().max(4096).nullable().exactOptional(),
  name: z.string().max(4096).nullable().exactOptional(),
})

export type PostAssets = z.infer<typeof PostAssetsSchema>

export const PostDataBundlesSchema = z.strictObject({
  datasetIds: z
    .array(z.string().regex(/^las:dataset:[a-f0-9]{32}$/))
    .min(1)
    .exactOptional(),
  description: z.string().max(4096).nullable().exactOptional(),
  name: z.string().max(4096).nullable().exactOptional(),
})

export type PostDataBundles = z.infer<typeof PostDataBundlesSchema>

export const PostDatasetsSchema = z.strictObject({
  containsPersonallyIdentifiableInformation: z.boolean().exactOptional(),
  description: z.string().max(4096).nullable().exactOptional(),
  metadata: z.object({}).exactOptional(),
  name: z.string().max(4096).nullable().exactOptional(),
  retentionInDays: z.int().min(1).exactOptional(),
})

export type PostDatasets = z.infer<typeof PostDatasetsSchema>

export const PostDocumentsSchema = z.strictObject({
  consentId: z
    .string()
    .regex(/^las:consent:[a-f0-9]{32}$/)
    .exactOptional(),
  content: z.string().min(1).max(6250000),
  contentType: z.enum(['application/pdf', 'image/jpeg', 'image/png', 'image/tiff']).nullable(),
  datasetId: z
    .string()
    .regex(/^las:dataset:[a-f0-9]{32}$/)
    .exactOptional(),
  description: z.string().max(4096).nullable().exactOptional(),
  groundTruth: z
    .array(
      z.strictObject({
        label: z
          .string()
          .regex(/^[0-9A-Za-z-_]+$/)
          .min(1)
          .max(36),
        value: z.union([
          z.string().min(0).max(512).nullable(),
          z.boolean().nullable(),
          z.number().nullable(),
          GroundTruthListSchema.nullable(),
        ]),
      }),
    )
    .exactOptional(),
  metadata: z.object({}).exactOptional(),
  name: z.string().max(4096).nullable().exactOptional(),
  retentionInDays: z.int().min(1).exactOptional(),
})

export type PostDocuments = z.infer<typeof PostDocumentsSchema>

export const PostHeartbeatsSchema = z.object({})

export type PostHeartbeats = z.infer<typeof PostHeartbeatsSchema>

export const PostModelsSchema = z.strictObject({
  description: z.string().max(4096).nullable().exactOptional(),
  fieldConfig: z.record(
    z.string(),
    z.xor([
      z.object({
        description: z.string().max(4096).nullable().exactOptional(),
        enum: z
          .array(
            z
              .string()
              .regex(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/)
              .min(1)
              .max(512),
          )
          .min(1)
          .max(500)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        maxLength: z.int().min(1).max(512).exactOptional(),
        type: z.enum(['amount', 'date', 'digits', 'enum', 'numeric', 'string']),
      }),
      z.object({
        fields: z.record(
          z.string(),
          z.object({
            description: z.string().max(4096).nullable().exactOptional(),
            enum: z
              .array(
                z
                  .string()
                  .regex(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/)
                  .min(1)
                  .max(512),
              )
              .min(1)
              .max(500)
              .refine((val) => new Set(val).size === val.length)
              .exactOptional(),
            maxLength: z.int().min(1).max(512).exactOptional(),
            type: z.enum(['amount', 'date', 'digits', 'enum', 'numeric', 'string']),
          }),
        ),
        type: z.literal('lines'),
      }),
    ]),
  ),
  height: z.int().min(97).max(1921).exactOptional(),
  metadata: z.object({}).exactOptional(),
  name: z.string().max(4096).nullable().exactOptional(),
  postprocessConfig: z
    .xor([
      z.strictObject({ strategy: z.literal('BEST_FIRST') }),
      z.strictObject({
        parameters: z.object({ collapse: z.boolean().exactOptional(), n: z.int().min(1).max(3) }),
        strategy: z.literal('BEST_N_PAGES'),
      }),
    ])
    .exactOptional(),
  preprocessConfig: z
    .strictObject({
      autoRotate: z.boolean(),
      imageQuality: z.enum(['LOW', 'HIGH']),
      maxPages: z.int().min(1).max(3),
    })
    .exactOptional(),
  width: z.int().min(97).max(1921).exactOptional(),
})

export type PostModels = z.infer<typeof PostModelsSchema>

export const PostOrganizationsSchema = z.strictObject({
  name: z.string().max(4096).nullable().exactOptional(),
})

export type PostOrganizations = z.infer<typeof PostOrganizationsSchema>

export const PostPaymentMethodsSchema = z.strictObject({
  description: z.string().max(4096).nullable().exactOptional(),
  name: z.string().max(4096).nullable().exactOptional(),
})

export type PostPaymentMethods = z.infer<typeof PostPaymentMethodsSchema>

export const PostPredictionsSchema = z.strictObject({
  autoRotate: z.boolean().exactOptional(),
  documentId: z.string().regex(/^las:document:[a-f0-9]{32}$/),
  imageQuality: z.enum(['LOW', 'HIGH']).exactOptional(),
  maxPages: z.int().min(1).max(3).exactOptional(),
  modelId: z.string().regex(/^(|las:organization:[a-z0-9-_]+\/)las:model:[a-z0-9-_]+$/),
  postprocessConfig: z
    .xor([
      z.strictObject({ strategy: z.literal('BEST_FIRST') }),
      z.strictObject({
        parameters: z.object({ collapse: z.boolean().exactOptional(), n: z.int().min(1).max(3) }),
        strategy: z.literal('BEST_N_PAGES'),
      }),
    ])
    .exactOptional(),
  rotation: z.union([z.literal(0), z.literal(90), z.literal(180), z.literal(270)]).exactOptional(),
  trainingId: z
    .string()
    .regex(/^las:model-training:[a-f0-9]{32}$/)
    .exactOptional(),
})

export type PostPredictions = z.infer<typeof PostPredictionsSchema>

export const PostSecretsSchema = z.strictObject({
  data: z.object({}),
  description: z.string().max(4096).nullable().exactOptional(),
  name: z.string().max(4096).nullable().exactOptional(),
})

export type PostSecrets = z.infer<typeof PostSecretsSchema>

export const PostSignUpSchema = z.strictObject({
  email: z.string().regex(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
  name: z.string().max(4096).nullable().exactOptional(),
  password: z
    .string()
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[\^$*.\[\]{}\(\)?\-"!@#%&\/,><':;|_~`])\S{8,99}$/,
    ),
  reCaptchaResponse: z.string(),
})

export type PostSignUp = z.infer<typeof PostSignUpSchema>

export const PostTrainingsSchema = z.strictObject({
  dataBundleIds: z
    .array(z.string().regex(/^las:model-data-bundle:[a-f0-9]{32}$/))
    .min(1)
    .exactOptional(),
  dataScientistAssistance: z.boolean().exactOptional(),
  description: z.string().max(4096).nullable().exactOptional(),
  instanceType: z.enum(['small-gpu', 'medium-gpu', 'large-gpu']).nullable().exactOptional(),
  metadata: z.object({}).exactOptional(),
  name: z.string().max(4096).nullable().exactOptional(),
  warmStartConfig: z
    .strictObject({ trainingId: z.string().regex(/^las:model-training:[a-f0-9]{32}$/) })
    .exactOptional(),
})

export type PostTrainings = z.infer<typeof PostTrainingsSchema>

export const PostTransitionExecutionSchema = z.object({})

export type PostTransitionExecution = z.infer<typeof PostTransitionExecutionSchema>

export const PostTransitionsSchema = z.strictObject({
  description: z.string().max(4096).nullable().exactOptional(),
  inputJsonSchema: z.object({}).exactOptional(),
  name: z.string().max(4096).nullable().exactOptional(),
  outputJsonSchema: z.object({}).exactOptional(),
  parameters: z
    .union([
      z.strictObject({
        cpu: z.union([z.literal(256), z.literal(512), z.literal(1024)]).exactOptional(),
        environment: z.record(z.string(), z.string()).exactOptional(),
        environmentSecrets: z.array(z.string().regex(/^las:secret:[a-f0-9]{32}$/)).exactOptional(),
        imageUrl: z.string(),
        memory: z
          .union([
            z.literal(512),
            z.literal(1024),
            z.literal(2048),
            z.literal(4096),
            z.literal(8192),
          ])
          .exactOptional(),
        secretId: z
          .string()
          .regex(/^las:secret:[a-f0-9]{32}$/)
          .exactOptional(),
      }),
      z.strictObject({
        assets: z
          .looseObject({
            jsRemoteComponent: z
              .string()
              .regex(/^las:asset:[a-f0-9]{32}$/)
              .exactOptional(),
          })
          .refine((val) =>
            Object.entries(val).every(
              ([key, value]) =>
                ['jsRemoteComponent'].includes(key) ||
                z
                  .string()
                  .regex(/^las:asset:[a-f0-9]{32}$/)
                  .safeParse(value).success,
            ),
          )
          .exactOptional(),
      }),
    ])
    .exactOptional(),
  timeoutInSeconds: z.int().min(60).max(1800).exactOptional(),
  transitionType: z.enum(['docker', 'manual']),
})

export type PostTransitions = z.infer<typeof PostTransitionsSchema>

export const PostUsersSchema = z.strictObject({
  appClientId: z
    .string()
    .regex(/^las:app-client:[a-z0-9-_]+$/)
    .exactOptional(),
  avatar: z.string().max(131072).nullable().exactOptional(),
  email: z.string().regex(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
  metadata: z.object({}).exactOptional(),
  name: z.string().max(4096).nullable().exactOptional(),
})

export type PostUsers = z.infer<typeof PostUsersSchema>

export const PostWorkflowExecutionsSchema = z.strictObject({ input: z.object({}) })

export type PostWorkflowExecutions = z.infer<typeof PostWorkflowExecutionsSchema>

export const PostWorkflowsSchema = z.strictObject({
  completedConfig: z
    .strictObject({
      environment: z.record(z.string(), z.string()).exactOptional(),
      environmentSecrets: z.array(z.string().regex(/^las:secret:[a-f0-9]{32}$/)).exactOptional(),
      imageUrl: z.string(),
      secretId: z
        .string()
        .regex(/^las:secret:[a-f0-9]{32}$/)
        .exactOptional(),
    })
    .exactOptional(),
  description: z.string().max(4096).nullable().exactOptional(),
  errorConfig: z
    .strictObject({
      email: z
        .string()
        .regex(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/)
        .exactOptional(),
      manualRetry: z.boolean().exactOptional(),
    })
    .exactOptional(),
  name: z.string().max(4096).nullable().exactOptional(),
  specification: z.strictObject({
    definition: z.object({}),
    language: z.literal('ASL').exactOptional(),
    version: z.literal('1.0.0').exactOptional(),
  }),
})

export type PostWorkflows = z.infer<typeof PostWorkflowsSchema>

export const PredictionSchema = z.strictObject({
  createdBy: z.string().max(4096).nullable().exactOptional(),
  createdTime: z
    .string()
    .regex(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    )
    .nullable()
    .exactOptional(),
  documentId: z.string().regex(/^las:document:[a-f0-9]{32}$/),
  inferenceTime: z.number().min(0),
  modelId: z.string().regex(/^(|las:organization:[a-z0-9-_]+\/)las:model:[a-z0-9-_]+$/),
  predictionId: z.string().regex(/^las:prediction:[a-f0-9]{32}$/),
  predictions: z.array(
    z.union([
      z.strictObject({
        confidence: z.number().min(0).max(1),
        label: z
          .string()
          .regex(/^[0-9A-Za-z-_]+$/)
          .min(1)
          .max(36),
        location: z.array(z.number().min(0).max(1)).length(4).exactOptional(),
        page: z.int().min(0).exactOptional(),
        value: z.string().min(1).max(512).nullable(),
      }),
      z.strictObject({
        label: z
          .string()
          .regex(/^[0-9A-Za-z-_]+$/)
          .min(1)
          .max(36),
        page: z.int().min(0).exactOptional(),
        value: z.array(
          z.array(
            z.strictObject({
              confidence: z.number().min(0).max(1),
              label: z
                .string()
                .regex(/^[0-9A-Za-z-_]+$/)
                .min(1)
                .max(36),
              location: z.array(z.number().min(0).max(1)).length(4).exactOptional(),
              page: z.int().min(0).exactOptional(),
              value: z.string().min(1).max(512).nullable(),
            }),
          ),
        ),
      }),
    ]),
  ),
  trainingId: z
    .string()
    .regex(/^las:model-training:[a-f0-9]{32}$/)
    .nullable()
    .exactOptional(),
})

export type Prediction = z.infer<typeof PredictionSchema>

export const PredictionsSchema = z.strictObject({
  nextToken: z.string().max(4096).nullable(),
  order: z.enum(['ascending', 'descending']).exactOptional(),
  predictions: z.array(
    z.strictObject({
      createdBy: z.string().max(4096).nullable().exactOptional(),
      createdTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable()
        .exactOptional(),
      documentId: z.string().regex(/^las:document:[a-f0-9]{32}$/),
      inferenceTime: z.number().min(0),
      modelId: z.string().regex(/^(|las:organization:[a-z0-9-_]+\/)las:model:[a-z0-9-_]+$/),
      predictionId: z.string().regex(/^las:prediction:[a-f0-9]{32}$/),
      predictions: z.array(
        z.union([
          z.strictObject({
            confidence: z.number().min(0).max(1),
            label: z
              .string()
              .regex(/^[0-9A-Za-z-_]+$/)
              .min(1)
              .max(36),
            location: z.array(z.number().min(0).max(1)).length(4).exactOptional(),
            page: z.int().min(0).exactOptional(),
            value: z.string().min(1).max(512).nullable(),
          }),
          z.strictObject({
            label: z
              .string()
              .regex(/^[0-9A-Za-z-_]+$/)
              .min(1)
              .max(36),
            page: z.int().min(0).exactOptional(),
            value: z.array(
              z.array(
                z.strictObject({
                  confidence: z.number().min(0).max(1),
                  label: z
                    .string()
                    .regex(/^[0-9A-Za-z-_]+$/)
                    .min(1)
                    .max(36),
                  location: z.array(z.number().min(0).max(1)).length(4).exactOptional(),
                  page: z.int().min(0).exactOptional(),
                  value: z.string().min(1).max(512).nullable(),
                }),
              ),
            ),
          }),
        ]),
      ),
      trainingId: z
        .string()
        .regex(/^las:model-training:[a-f0-9]{32}$/)
        .nullable()
        .exactOptional(),
    }),
  ),
  sortBy: z.literal('createdTime').exactOptional(),
})

export type Predictions = z.infer<typeof PredictionsSchema>

export const ProfileSchema = z.strictObject({
  createdTime: z
    .string()
    .regex(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    )
    .nullable()
    .exactOptional(),
  email: z
    .string()
    .regex(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/)
    .exactOptional(),
  familyName: z.string().max(4096).nullable().exactOptional(),
  givenName: z.string().max(4096).nullable().exactOptional(),
  locale: z.string().max(4096).nullable().exactOptional(),
  metadata: z.object({}).nullable().exactOptional(),
  name: z.string().max(4096).nullable().exactOptional(),
  picture: z.string().max(4096).nullable().exactOptional(),
  profileId: z.string().regex(/^las:profile:[a-f0-9]{32}$/),
  updatedTime: z
    .string()
    .regex(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    )
    .nullable()
    .exactOptional(),
})

export type Profile = z.infer<typeof ProfileSchema>

export const SecretSchema = z.strictObject({
  createdBy: z.string().max(4096).nullable(),
  createdTime: z
    .string()
    .regex(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    )
    .nullable(),
  description: z.string().max(4096).nullable(),
  name: z.string().max(4096).nullable(),
  secretId: z.string().regex(/^las:secret:[a-f0-9]{32}$/),
  updatedBy: z.string().max(4096).nullable(),
  updatedTime: z
    .string()
    .regex(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    )
    .nullable(),
})

export type Secret = z.infer<typeof SecretSchema>

export const SecretsSchema = z.strictObject({
  nextToken: z.string().max(4096).nullable(),
  secrets: z.array(
    z.strictObject({
      createdBy: z.string().max(4096).nullable(),
      createdTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable(),
      description: z.string().max(4096).nullable(),
      name: z.string().max(4096).nullable(),
      secretId: z.string().regex(/^las:secret:[a-f0-9]{32}$/),
      updatedBy: z.string().max(4096).nullable(),
      updatedTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable(),
    }),
  ),
})

export type Secrets = z.infer<typeof SecretsSchema>

export const SignUpSchema = z.strictObject({
  clientId: z.string(),
  username: z.string().regex(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
})

export type SignUp = z.infer<typeof SignUpSchema>

export const TrainingSchema = z.strictObject({
  createdBy: z.string().max(4096).nullable(),
  createdTime: z
    .string()
    .regex(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    )
    .nullable(),
  dataBundleIds: z.array(z.string().regex(/^las:model-data-bundle:[a-f0-9]{32}$/)),
  dataScientistAssistance: z.boolean().exactOptional(),
  deploymentEnvironmentId: z
    .string()
    .regex(
      /^(|las:organization:[a-z0-9-_]+\/)las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/,
    )
    .nullable()
    .exactOptional(),
  description: z.string().max(4096).nullable(),
  evaluation: z.object({}),
  gpuHours: z.number().min(0).nullable(),
  instanceType: z.enum(['small-gpu', 'medium-gpu', 'large-gpu']),
  metadata: z.object({}).nullable(),
  modelId: z.string().regex(/^las:model:[a-z0-9-_]+$/),
  name: z.string().max(4096).nullable(),
  status: z.enum([
    'waiting-for-approval',
    'pending',
    'running',
    'succeeded',
    'failed',
    'cancelled',
  ]),
  trainingId: z.string().regex(/^las:model-training:[a-f0-9]{32}$/),
  updatedBy: z.string().max(4096).nullable(),
  updatedTime: z
    .string()
    .regex(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    )
    .nullable(),
  warmStartConfig: z
    .union([
      z.strictObject({ trainingId: z.string().regex(/^las:model-training:[a-f0-9]{32}$/) }),
      z.strictObject({}),
    ])
    .exactOptional(),
})

export type Training = z.infer<typeof TrainingSchema>

export const TrainingsSchema = z.strictObject({
  nextToken: z.string().max(4096).nullable(),
  status: z
    .array(
      z.enum(['waiting-for-approval', 'pending', 'running', 'succeeded', 'failed', 'cancelled']),
    )
    .exactOptional(),
  trainings: z.array(
    z.strictObject({
      createdBy: z.string().max(4096).nullable(),
      createdTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable(),
      dataBundleIds: z.array(z.string().regex(/^las:model-data-bundle:[a-f0-9]{32}$/)),
      dataScientistAssistance: z.boolean().exactOptional(),
      deploymentEnvironmentId: z
        .string()
        .regex(
          /^(|las:organization:[a-z0-9-_]+\/)las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/,
        )
        .nullable()
        .exactOptional(),
      description: z.string().max(4096).nullable(),
      evaluation: z.object({}),
      gpuHours: z.number().min(0).nullable(),
      instanceType: z.enum(['small-gpu', 'medium-gpu', 'large-gpu']),
      metadata: z.object({}).nullable(),
      modelId: z.string().regex(/^las:model:[a-z0-9-_]+$/),
      name: z.string().max(4096).nullable(),
      status: z.enum([
        'waiting-for-approval',
        'pending',
        'running',
        'succeeded',
        'failed',
        'cancelled',
      ]),
      trainingId: z.string().regex(/^las:model-training:[a-f0-9]{32}$/),
      updatedBy: z.string().max(4096).nullable(),
      updatedTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable(),
      warmStartConfig: z
        .union([
          z.strictObject({ trainingId: z.string().regex(/^las:model-training:[a-f0-9]{32}$/) }),
          z.strictObject({}),
        ])
        .exactOptional(),
    }),
  ),
})

export type Trainings = z.infer<typeof TrainingsSchema>

export const TransitionSchema = z.strictObject({
  assets: z
    .looseObject({
      jsRemoteComponent: z
        .string()
        .regex(/^las:asset:[a-f0-9]{32}$/)
        .exactOptional(),
    })
    .refine((val) =>
      Object.entries(val).every(
        ([key, value]) =>
          ['jsRemoteComponent'].includes(key) ||
          z
            .string()
            .regex(/^las:asset:[a-f0-9]{32}$/)
            .safeParse(value).success,
      ),
    )
    .exactOptional(),
  createdBy: z.string().max(4096).nullable(),
  createdTime: z
    .string()
    .regex(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    )
    .nullable(),
  description: z.string().max(4096).nullable(),
  inputJsonSchema: z.object({}).exactOptional(),
  name: z.string().max(4096).nullable(),
  outputJsonSchema: z.object({}).exactOptional(),
  parameters: z.object({}),
  timeoutInSeconds: z.int().min(60).max(1800),
  transitionId: z.union([
    z.string().regex(/^las:transition:[a-f0-9]{32}$/),
    z.string().regex(/^las:transition:commons-[0-9A-Za-z-]+$/),
  ]),
  transitionType: z.enum(['docker', 'manual']),
  updatedBy: z.string().max(4096).nullable(),
  updatedTime: z
    .string()
    .regex(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    )
    .nullable(),
})

export type Transition = z.infer<typeof TransitionSchema>

export const TransitionExecutionSchema = z.strictObject({
  completedBy: z.string().max(4096).nullable(),
  endTime: z
    .string()
    .regex(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    )
    .nullable()
    .exactOptional(),
  executionId: z.string().regex(/^las:transition-execution:[a-f0-9]{32}$/),
  input: z.object({}).nullable(),
  logId: z
    .string()
    .regex(/^las:log:[a-f0-9]{32}$/)
    .nullable()
    .exactOptional(),
  startTime: z
    .string()
    .regex(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    )
    .nullable()
    .exactOptional(),
  status: z.enum(['running', 'succeeded', 'failed', 'rejected', 'retry']),
  transitionId: z.union([
    z.string().regex(/^las:transition:[a-f0-9]{32}$/),
    z.string().regex(/^las:transition:commons-[0-9A-Za-z-]+$/),
  ]),
})

export type TransitionExecution = z.infer<typeof TransitionExecutionSchema>

export const TransitionExecutionsSchema = z.strictObject({
  executions: z.array(
    z.strictObject({
      completedBy: z.string().max(4096).nullable(),
      endTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable()
        .exactOptional(),
      executionId: z.string().regex(/^las:transition-execution:[a-f0-9]{32}$/),
      input: z.object({}).nullable(),
      logId: z
        .string()
        .regex(/^las:log:[a-f0-9]{32}$/)
        .nullable()
        .exactOptional(),
      startTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable()
        .exactOptional(),
      status: z.enum(['running', 'succeeded', 'failed', 'rejected', 'retry']),
      transitionId: z.union([
        z.string().regex(/^las:transition:[a-f0-9]{32}$/),
        z.string().regex(/^las:transition:commons-[0-9A-Za-z-]+$/),
      ]),
    }),
  ),
  nextToken: z.string().max(4096).nullable(),
  status: z.array(z.enum(['running', 'succeeded', 'failed', 'rejected', 'retry'])).exactOptional(),
  transitionId: z.union([
    z.string().regex(/^las:transition:[a-f0-9]{32}$/),
    z.string().regex(/^las:transition:commons-[0-9A-Za-z-]+$/),
  ]),
})

export type TransitionExecutions = z.infer<typeof TransitionExecutionsSchema>

export const TransitionsSchema = z.strictObject({
  nextToken: z.string().max(4096).nullable(),
  transitionType: z.array(z.enum(['docker', 'manual'])).exactOptional(),
  transitions: z.array(
    z.strictObject({
      assets: z
        .looseObject({
          jsRemoteComponent: z
            .string()
            .regex(/^las:asset:[a-f0-9]{32}$/)
            .exactOptional(),
        })
        .refine((val) =>
          Object.entries(val).every(
            ([key, value]) =>
              ['jsRemoteComponent'].includes(key) ||
              z
                .string()
                .regex(/^las:asset:[a-f0-9]{32}$/)
                .safeParse(value).success,
          ),
        )
        .exactOptional(),
      createdBy: z.string().max(4096).nullable(),
      createdTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable(),
      description: z.string().max(4096).nullable(),
      inputJsonSchema: z.object({}).exactOptional(),
      name: z.string().max(4096).nullable(),
      outputJsonSchema: z.object({}).exactOptional(),
      parameters: z.object({}),
      timeoutInSeconds: z.int().min(60).max(1800),
      transitionId: z.union([
        z.string().regex(/^las:transition:[a-f0-9]{32}$/),
        z.string().regex(/^las:transition:commons-[0-9A-Za-z-]+$/),
      ]),
      transitionType: z.enum(['docker', 'manual']),
      updatedBy: z.string().max(4096).nullable(),
      updatedTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable(),
    }),
  ),
})

export type Transitions = z.infer<typeof TransitionsSchema>

export const UserSchema = z.strictObject({
  avatar: z.string().max(131072).nullable().exactOptional(),
  createdBy: z.string().max(4096).nullable(),
  createdTime: z
    .string()
    .regex(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    )
    .nullable(),
  email: z.string().regex(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
  metadata: z.object({}).nullable().exactOptional(),
  name: z.string().max(4096).nullable().exactOptional(),
  profileId: z
    .string()
    .regex(/^las:profile:[a-f0-9]{32}$/)
    .nullable()
    .exactOptional(),
  updatedBy: z.string().max(4096).nullable(),
  updatedTime: z
    .string()
    .regex(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    )
    .nullable(),
  userId: z.string().regex(/^las:user:[a-f0-9]{32}$/),
})

export type User = z.infer<typeof UserSchema>

export const UsersSchema = z.strictObject({
  nextToken: z.string().max(4096).nullable(),
  users: z.array(
    z.strictObject({
      avatar: z.string().max(131072).nullable().exactOptional(),
      createdBy: z.string().max(4096).nullable(),
      createdTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable(),
      email: z.string().regex(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
      metadata: z.object({}).nullable().exactOptional(),
      name: z.string().max(4096).nullable().exactOptional(),
      profileId: z
        .string()
        .regex(/^las:profile:[a-f0-9]{32}$/)
        .nullable()
        .exactOptional(),
      updatedBy: z.string().max(4096).nullable(),
      updatedTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable(),
      userId: z.string().regex(/^las:user:[a-f0-9]{32}$/),
    }),
  ),
})

export type Users = z.infer<typeof UsersSchema>

export const WorkflowSchema = z.strictObject({
  completedConfig: z
    .strictObject({
      environment: z.record(z.string(), z.string()).exactOptional(),
      environmentSecrets: z.array(z.string().regex(/^las:secret:[a-f0-9]{32}$/)).exactOptional(),
      imageUrl: z.string(),
      secretId: z
        .string()
        .regex(/^las:secret:[a-f0-9]{32}$/)
        .exactOptional(),
    })
    .nullable(),
  createdBy: z.string().max(4096).nullable(),
  createdTime: z
    .string()
    .regex(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    )
    .nullable(),
  description: z.string().max(4096).nullable(),
  errorConfig: z
    .strictObject({
      email: z
        .string()
        .regex(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/)
        .exactOptional(),
      manualRetry: z.boolean().exactOptional(),
    })
    .nullable(),
  name: z.string().max(4096).nullable(),
  numberOfRunningExecutions: z.int(),
  updatedBy: z.string().max(4096).nullable(),
  updatedTime: z
    .string()
    .regex(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    )
    .nullable(),
  workflowId: z.string().regex(/^las:workflow:[a-f0-9]{32}$/),
})

export type Workflow = z.infer<typeof WorkflowSchema>

export const WorkflowExecutionSchema = z.strictObject({
  completedBy: z
    .array(
      z.union([
        z.string().regex(/^las:user:[a-f0-9]{32}$/),
        z.string().regex(/^las:app-client:[a-z0-9-_]+$/),
      ]),
    )
    .exactOptional(),
  completedTaskLogId: z
    .string()
    .regex(/^las:log:[a-f0-9]{32}$/)
    .nullable()
    .exactOptional(),
  endTime: z
    .string()
    .regex(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    )
    .nullable(),
  events: z.array(z.object({})).exactOptional(),
  executionId: z.string().regex(/^las:workflow-execution:[a-f0-9]{32}$/),
  input: z.object({}).nullable(),
  logId: z
    .string()
    .regex(/^las:log:[a-f0-9]{32}$/)
    .nullable()
    .exactOptional(),
  output: z.object({}).nullable(),
  startTime: z
    .string()
    .regex(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    )
    .nullable(),
  status: z.enum(['running', 'succeeded', 'failed', 'rejected', 'retry', 'error']),
  transitionExecutions: z.object({}).nullable(),
  workflowId: z.string().regex(/^las:workflow:[a-f0-9]{32}$/),
})

export type WorkflowExecution = z.infer<typeof WorkflowExecutionSchema>

export const WorkflowExecutionsSchema = z.strictObject({
  executions: z.array(
    z.strictObject({
      completedBy: z
        .array(
          z.union([
            z.string().regex(/^las:user:[a-f0-9]{32}$/),
            z.string().regex(/^las:app-client:[a-z0-9-_]+$/),
          ]),
        )
        .exactOptional(),
      completedTaskLogId: z
        .string()
        .regex(/^las:log:[a-f0-9]{32}$/)
        .nullable()
        .exactOptional(),
      endTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable(),
      events: z.array(z.object({})).exactOptional(),
      executionId: z.string().regex(/^las:workflow-execution:[a-f0-9]{32}$/),
      input: z.object({}).nullable(),
      logId: z
        .string()
        .regex(/^las:log:[a-f0-9]{32}$/)
        .nullable()
        .exactOptional(),
      output: z.object({}).nullable(),
      startTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable(),
      status: z.enum(['running', 'succeeded', 'failed', 'rejected', 'retry', 'error']),
      transitionExecutions: z.object({}).nullable(),
      workflowId: z.string().regex(/^las:workflow:[a-f0-9]{32}$/),
    }),
  ),
  nextToken: z.string().max(4096).nullable(),
  order: z.enum(['ascending', 'descending']).exactOptional(),
  sortBy: z.enum(['startTime', 'endTime']).exactOptional(),
  status: z
    .array(z.enum(['running', 'succeeded', 'failed', 'rejected', 'retry', 'error']))
    .exactOptional(),
  workflowId: z.string().regex(/^las:workflow:[a-f0-9]{32}$/),
})

export type WorkflowExecutions = z.infer<typeof WorkflowExecutionsSchema>

export const WorkflowsSchema = z.strictObject({
  nextToken: z.string().max(4096).nullable(),
  workflows: z.array(
    z.strictObject({
      completedConfig: z
        .strictObject({
          environment: z.record(z.string(), z.string()).exactOptional(),
          environmentSecrets: z
            .array(z.string().regex(/^las:secret:[a-f0-9]{32}$/))
            .exactOptional(),
          imageUrl: z.string(),
          secretId: z
            .string()
            .regex(/^las:secret:[a-f0-9]{32}$/)
            .exactOptional(),
        })
        .nullable(),
      createdBy: z.string().max(4096).nullable(),
      createdTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable(),
      description: z.string().max(4096).nullable(),
      errorConfig: z
        .strictObject({
          email: z
            .string()
            .regex(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/)
            .exactOptional(),
          manualRetry: z.boolean().exactOptional(),
        })
        .nullable(),
      name: z.string().max(4096).nullable(),
      numberOfRunningExecutions: z.int(),
      updatedBy: z.string().max(4096).nullable(),
      updatedTime: z
        .string()
        .regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        )
        .nullable(),
      workflowId: z.string().regex(/^las:workflow:[a-f0-9]{32}$/),
    }),
  ),
})

export type Workflows = z.infer<typeof WorkflowsSchema>

export const OAuth2SecurityScheme = {
  flows: {
    clientCredentials: {
      scopes: {
        'api.lucidtech.ai/appclients:read': 'Read permissions',
        'api.lucidtech.ai/appclients:write': 'Write permissions',
        'api.lucidtech.ai/assets:read': 'Read permissions',
        'api.lucidtech.ai/assets:write': 'Write permissions',
        'api.lucidtech.ai/databundles:read': 'Read permissions',
        'api.lucidtech.ai/databundles:write': 'Write permissions',
        'api.lucidtech.ai/datasets:read': 'Read permissions',
        'api.lucidtech.ai/datasets:write': 'Write permissions',
        'api.lucidtech.ai/deploymentenvironments:read': 'Read permissions',
        'api.lucidtech.ai/documents:read': 'Read permissions',
        'api.lucidtech.ai/documents:write': 'Write permissions',
        'api.lucidtech.ai/logs:read': 'Read permissions',
        'api.lucidtech.ai/models:read': 'Read permissions',
        'api.lucidtech.ai/models:write': 'Write permissions',
        'api.lucidtech.ai/organizations:read': 'Read permissions',
        'api.lucidtech.ai/organizations:write': 'Write permissions',
        'api.lucidtech.ai/paymentmethods:read': 'Read permissions',
        'api.lucidtech.ai/paymentmethods:write': 'Write permissions',
        'api.lucidtech.ai/plans:read': 'Read permissions',
        'api.lucidtech.ai/predictions:read': 'Read permissions',
        'api.lucidtech.ai/predictions:write': 'Write permissions',
        'api.lucidtech.ai/profiles:read': 'Read permissions',
        'api.lucidtech.ai/profiles:write': 'Write permissions',
        'api.lucidtech.ai/secrets:read': 'Read permissions',
        'api.lucidtech.ai/secrets:write': 'Write permissions',
        'api.lucidtech.ai/trainings:read': 'Read permissions',
        'api.lucidtech.ai/trainings:write': 'Write permissions',
        'api.lucidtech.ai/transitions.executions.heartbeats:write': 'Write permissions',
        'api.lucidtech.ai/transitions.executions:read': 'Read permissions',
        'api.lucidtech.ai/transitions.executions:write': 'Write permissions',
        'api.lucidtech.ai/transitions:read': 'Read permissions',
        'api.lucidtech.ai/transitions:write': 'Write permissions',
        'api.lucidtech.ai/users:read': 'Read permissions',
        'api.lucidtech.ai/users:write': 'Write permissions',
        'api.lucidtech.ai/workflows.executions:read': 'Read permissions',
        'api.lucidtech.ai/workflows.executions:write': 'Write permissions',
        'api.lucidtech.ai/workflows:read': 'Read permissions',
        'api.lucidtech.ai/workflows:write': 'Write permissions',
      },
      tokenUrl: 'https://auth.lucidtech.ai/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getAppClientsHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z.string().exactOptional(),
  }),
  response: AppClientsSchema,
})

export const postAppClientsHandler = defineHandler({
  header: z.object({ 'content-type': z.string() }),
  json: PostAppClientsSchema,
  response: AppClientSchema,
})

export const optionsAppClientsHandler = defineHandler({ json: EmptySchema, response: EmptySchema })

export const deleteAppClientsAppClientIdHandler = defineHandler({
  param: z.object({ appClientId: z.string() }),
  response: AppClientSchema,
})

export const optionsAppClientsAppClientIdHandler = defineHandler({
  param: z.object({ appClientId: z.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const patchAppClientsAppClientIdHandler = defineHandler({
  param: z.object({ appClientId: z.string() }),
  header: z.object({ 'content-type': z.string() }),
  json: PatchAppClientIdSchema,
  response: AppClientSchema,
})

export const getAssetsHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z.string().exactOptional(),
  }),
  response: AssetsSchema,
})

export const postAssetsHandler = defineHandler({
  header: z.object({ 'content-type': z.string() }),
  json: PostAssetsSchema,
  response: AssetSchema,
})

export const optionsAssetsHandler = defineHandler({ json: EmptySchema, response: EmptySchema })

export const getAssetsAssetIdHandler = defineHandler({
  param: z.object({ assetId: z.string() }),
  response: AssetSchema,
})

export const deleteAssetsAssetIdHandler = defineHandler({
  param: z.object({ assetId: z.string() }),
  response: AssetSchema,
})

export const optionsAssetsAssetIdHandler = defineHandler({
  param: z.object({ assetId: z.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const patchAssetsAssetIdHandler = defineHandler({
  param: z.object({ assetId: z.string() }),
  header: z.object({ 'content-type': z.string() }),
  json: PatchAssetIdSchema,
  response: AssetSchema,
})

export const getDatasetsHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z.string().exactOptional(),
  }),
  response: DatasetsSchema,
})

export const postDatasetsHandler = defineHandler({
  header: z.object({ 'content-type': z.string() }),
  json: PostDatasetsSchema,
  response: DatasetSchema,
})

export const optionsDatasetsHandler = defineHandler({ json: EmptySchema, response: EmptySchema })

export const getDatasetsDatasetIdHandler = defineHandler({
  param: z.object({ datasetId: z.string() }),
  response: DatasetSchema,
})

export const deleteDatasetsDatasetIdHandler = defineHandler({
  param: z.object({ datasetId: z.string() }),
  response: DatasetSchema,
})

export const optionsDatasetsDatasetIdHandler = defineHandler({
  param: z.object({ datasetId: z.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const patchDatasetsDatasetIdHandler = defineHandler({
  param: z.object({ datasetId: z.string() }),
  header: z.object({ 'content-type': z.string() }),
  json: PatchDatasetIdSchema,
  response: DatasetSchema,
})

export const getDeploymentEnvironmentsHandler = defineHandler({
  query: z.object({
    owner: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
    maxResults: z.string().exactOptional(),
  }),
  response: DeploymentEnvironmentsSchema,
})

export const optionsDeploymentEnvironmentsHandler = defineHandler({
  json: EmptySchema,
  response: EmptySchema,
})

export const getDeploymentEnvironmentsDeploymentEnvironmentIdHandler = defineHandler({
  param: z.object({ deploymentEnvironmentId: z.string() }),
  response: DeploymentEnvironmentSchema,
})

export const optionsDeploymentEnvironmentsDeploymentEnvironmentIdHandler = defineHandler({
  param: z.object({ deploymentEnvironmentId: z.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const getDocumentsHandler = defineHandler({
  query: z.object({
    datasetId: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
    order: z.string().exactOptional(),
    documentId: z.string().exactOptional(),
    consentId: z.string().exactOptional(),
    maxResults: z.string().exactOptional(),
    sortBy: z.string().exactOptional(),
  }),
  response: DocumentsSchema,
})

export const postDocumentsHandler = defineHandler({
  header: z.object({ 'content-type': z.string() }),
  json: PostDocumentsSchema,
  response: DocumentSchema,
})

export const deleteDocumentsHandler = defineHandler({
  query: z.object({
    consentId: z.string().exactOptional(),
    datasetId: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
    maxResults: z.string().exactOptional(),
  }),
  response: DocumentsSchema,
})

export const optionsDocumentsHandler = defineHandler({ json: EmptySchema, response: EmptySchema })

export const getDocumentsDocumentIdHandler = defineHandler({
  param: z.object({ documentId: z.string() }),
  response: DocumentSchema,
})

export const deleteDocumentsDocumentIdHandler = defineHandler({
  param: z.object({ documentId: z.string() }),
  response: DocumentSchema,
})

export const optionsDocumentsDocumentIdHandler = defineHandler({
  param: z.object({ documentId: z.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const patchDocumentsDocumentIdHandler = defineHandler({
  param: z.object({ documentId: z.string() }),
  header: z.object({ 'content-type': z.string() }),
  json: PatchDocumentIdSchema,
  response: DocumentSchema,
})

export const getLogsHandler = defineHandler({
  query: z.object({
    workflowId: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
    order: z.string().exactOptional(),
    transitionExecutionId: z.string().exactOptional(),
    transitionId: z.string().exactOptional(),
    maxResults: z.string().exactOptional(),
    workflowExecutionId: z.string().exactOptional(),
  }),
  response: LogsSchema,
})

export const optionsLogsHandler = defineHandler({ json: EmptySchema, response: EmptySchema })

export const getLogsLogIdHandler = defineHandler({
  param: z.object({ logId: z.string() }),
  response: LogSchema,
})

export const optionsLogsLogIdHandler = defineHandler({
  param: z.object({ logId: z.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const getModelsHandler = defineHandler({
  query: z.object({
    owner: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
    maxResults: z.string().exactOptional(),
  }),
  response: ModelsSchema,
})

export const postModelsHandler = defineHandler({
  header: z.object({ 'content-type': z.string() }),
  json: PostModelsSchema,
  response: ModelSchema,
})

export const optionsModelsHandler = defineHandler({ json: EmptySchema, response: EmptySchema })

export const getModelsModelIdHandler = defineHandler({
  param: z.object({ modelId: z.string() }),
  response: ModelSchema,
})

export const deleteModelsModelIdHandler = defineHandler({
  param: z.object({ modelId: z.string() }),
  response: ModelSchema,
})

export const optionsModelsModelIdHandler = defineHandler({
  param: z.object({ modelId: z.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const patchModelsModelIdHandler = defineHandler({
  param: z.object({ modelId: z.string() }),
  header: z.object({ 'content-type': z.string() }),
  json: PatchModelIdSchema,
  response: ModelSchema,
})

export const getModelsModelIdDataBundlesHandler = defineHandler({
  param: z.object({ modelId: z.string() }),
  query: z.object({
    status: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
    maxResults: z.string().exactOptional(),
  }),
  response: DataBundlesSchema,
})

export const postModelsModelIdDataBundlesHandler = defineHandler({
  param: z.object({ modelId: z.string() }),
  header: z.object({ 'content-type': z.string() }),
  json: PostDataBundlesSchema,
  response: DataBundleSchema,
})

export const optionsModelsModelIdDataBundlesHandler = defineHandler({
  param: z.object({ modelId: z.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const deleteModelsModelIdDataBundlesDataBundleIdHandler = defineHandler({
  param: z.object({ dataBundleId: z.string(), modelId: z.string() }),
  response: DataBundleSchema,
})

export const optionsModelsModelIdDataBundlesDataBundleIdHandler = defineHandler({
  param: z.object({ dataBundleId: z.string(), modelId: z.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const patchModelsModelIdDataBundlesDataBundleIdHandler = defineHandler({
  param: z.object({ dataBundleId: z.string(), modelId: z.string() }),
  header: z.object({ 'content-type': z.string() }),
  json: PatchDataBundleIdSchema,
  response: DataBundleSchema,
})

export const getModelsModelIdTrainingsHandler = defineHandler({
  param: z.object({ modelId: z.string() }),
  query: z.object({
    status: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
    maxResults: z.string().exactOptional(),
  }),
  response: TrainingsSchema,
})

export const postModelsModelIdTrainingsHandler = defineHandler({
  param: z.object({ modelId: z.string() }),
  header: z.object({ 'content-type': z.string() }),
  json: PostTrainingsSchema,
  response: TrainingSchema,
})

export const optionsModelsModelIdTrainingsHandler = defineHandler({
  param: z.object({ modelId: z.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const optionsModelsModelIdTrainingsTrainingIdHandler = defineHandler({
  param: z.object({ modelId: z.string(), trainingId: z.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const patchModelsModelIdTrainingsTrainingIdHandler = defineHandler({
  param: z.object({ modelId: z.string(), trainingId: z.string() }),
  header: z.object({ 'content-type': z.string() }),
  json: PatchTrainingIdSchema,
  response: TrainingSchema,
})

export const getOrganizationsHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z.string().exactOptional(),
  }),
  response: OrganizationsSchema,
})

export const postOrganizationsHandler = defineHandler({
  header: z.object({ 'content-type': z.string() }),
  json: PostOrganizationsSchema,
  response: OrganizationSchema,
})

export const optionsOrganizationsHandler = defineHandler({
  json: EmptySchema,
  response: EmptySchema,
})

export const getOrganizationsOrganizationIdHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  response: OrganizationSchema,
})

export const optionsOrganizationsOrganizationIdHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const patchOrganizationsOrganizationIdHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  header: z.object({ 'content-type': z.string() }),
  json: PatchOrganizationIdSchema,
  response: OrganizationSchema,
})

export const getPaymentMethodsHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z.string().exactOptional(),
  }),
  response: PaymentMethodsSchema,
})

export const postPaymentMethodsHandler = defineHandler({
  header: z.object({ 'content-type': z.string() }),
  json: PostPaymentMethodsSchema,
  response: PaymentMethodSchema,
})

export const optionsPaymentMethodsHandler = defineHandler({
  json: EmptySchema,
  response: EmptySchema,
})

export const getPaymentMethodsPaymentMethodIdHandler = defineHandler({
  param: z.object({ paymentMethodId: z.string() }),
  response: PaymentMethodSchema,
})

export const deletePaymentMethodsPaymentMethodIdHandler = defineHandler({
  param: z.object({ paymentMethodId: z.string() }),
  response: PaymentMethodSchema,
})

export const optionsPaymentMethodsPaymentMethodIdHandler = defineHandler({
  param: z.object({ paymentMethodId: z.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const patchPaymentMethodsPaymentMethodIdHandler = defineHandler({
  param: z.object({ paymentMethodId: z.string() }),
  header: z.object({ 'content-type': z.string() }),
  json: PatchPaymentMethodIdSchema,
  response: PaymentMethodSchema,
})

export const getPlansHandler = defineHandler({
  query: z.object({
    owner: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
    maxResults: z.string().exactOptional(),
  }),
  response: PlansSchema,
})

export const optionsPlansHandler = defineHandler({ json: EmptySchema, response: EmptySchema })

export const getPlansPlanIdHandler = defineHandler({
  param: z.object({ planId: z.string() }),
  response: PlanSchema,
})

export const optionsPlansPlanIdHandler = defineHandler({
  param: z.object({ planId: z.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const getPredictionsHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z.string().exactOptional(),
    sortBy: z.string().exactOptional(),
    order: z.string().exactOptional(),
  }),
  response: PredictionsSchema,
})

export const postPredictionsHandler = defineHandler({
  header: z.object({ 'content-type': z.string() }),
  json: PostPredictionsSchema,
  response: PredictionSchema,
})

export const optionsPredictionsHandler = defineHandler({ json: EmptySchema, response: EmptySchema })

export const getProfilesProfileIdHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  response: ProfileSchema,
})

export const optionsProfilesProfileIdHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const patchProfilesProfileIdHandler = defineHandler({
  param: z.object({ profileId: z.string() }),
  response: ProfileSchema,
})

export const getSecretsHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z.string().exactOptional(),
  }),
  response: SecretsSchema,
})

export const postSecretsHandler = defineHandler({
  header: z.object({ 'content-type': z.string() }),
  json: PostSecretsSchema,
  response: SecretSchema,
})

export const optionsSecretsHandler = defineHandler({ json: EmptySchema, response: EmptySchema })

export const deleteSecretsSecretIdHandler = defineHandler({
  param: z.object({ secretId: z.string() }),
  response: SecretSchema,
})

export const optionsSecretsSecretIdHandler = defineHandler({
  param: z.object({ secretId: z.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const patchSecretsSecretIdHandler = defineHandler({
  param: z.object({ secretId: z.string() }),
  header: z.object({ 'content-type': z.string() }),
  json: PatchSecretIdSchema,
  response: SecretSchema,
})

export const postSignupHandler = defineHandler({
  header: z.object({ 'content-type': z.string() }),
  json: PostSignUpSchema,
  response: SignUpSchema,
})

export const optionsSignupHandler = defineHandler({ json: EmptySchema, response: EmptySchema })

export const getTransitionsHandler = defineHandler({
  query: z.object({
    transitionType: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
    maxResults: z.string().exactOptional(),
  }),
  response: TransitionsSchema,
})

export const postTransitionsHandler = defineHandler({
  header: z.object({ 'content-type': z.string() }),
  json: PostTransitionsSchema,
  response: TransitionSchema,
})

export const optionsTransitionsHandler = defineHandler({ json: EmptySchema, response: EmptySchema })

export const getTransitionsTransitionIdHandler = defineHandler({
  param: z.object({ transitionId: z.string() }),
  response: TransitionSchema,
})

export const deleteTransitionsTransitionIdHandler = defineHandler({
  param: z.object({ transitionId: z.string() }),
  response: TransitionSchema,
})

export const optionsTransitionsTransitionIdHandler = defineHandler({
  param: z.object({ transitionId: z.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const patchTransitionsTransitionIdHandler = defineHandler({
  param: z.object({ transitionId: z.string() }),
  header: z.object({ 'content-type': z.string() }),
  json: PatchTransitionIdSchema,
  response: TransitionSchema,
})

export const getTransitionsTransitionIdExecutionsHandler = defineHandler({
  param: z.object({ transitionId: z.string() }),
  query: z.object({
    nextToken: z.string().exactOptional(),
    order: z.string().exactOptional(),
    executionId: z.string().exactOptional(),
    status: z.string().exactOptional(),
    maxResults: z.string().exactOptional(),
    sortBy: z.string().exactOptional(),
  }),
  response: TransitionExecutionsSchema,
})

export const postTransitionsTransitionIdExecutionsHandler = defineHandler({
  param: z.object({ transitionId: z.string() }),
  header: z.object({ 'content-type': z.string() }),
  json: PostTransitionExecutionSchema,
  response: TransitionExecutionSchema,
})

export const optionsTransitionsTransitionIdExecutionsHandler = defineHandler({
  param: z.object({ transitionId: z.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const getTransitionsTransitionIdExecutionsExecutionIdHandler = defineHandler({
  param: z.object({ transitionId: z.string(), executionId: z.string() }),
  response: TransitionExecutionSchema,
})

export const optionsTransitionsTransitionIdExecutionsExecutionIdHandler = defineHandler({
  param: z.object({ transitionId: z.string(), executionId: z.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const patchTransitionsTransitionIdExecutionsExecutionIdHandler = defineHandler({
  param: z.object({ transitionId: z.string(), executionId: z.string() }),
  header: z.object({ 'content-type': z.string() }),
  json: PatchTransistionExecutionIdSchema,
  response: TransitionExecutionSchema,
})

export const postTransitionsTransitionIdExecutionsExecutionIdHeartbeatsHandler = defineHandler({
  param: z.object({ transitionId: z.string(), executionId: z.string() }),
  header: z.object({ 'content-type': z.string() }),
  json: PostHeartbeatsSchema,
  response: EmptySchema,
})

export const optionsTransitionsTransitionIdExecutionsExecutionIdHeartbeatsHandler = defineHandler({
  param: z.object({ transitionId: z.string(), executionId: z.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const getUsersHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z.string().exactOptional(),
  }),
  response: UsersSchema,
})

export const postUsersHandler = defineHandler({
  header: z.object({ 'content-type': z.string() }),
  json: PostUsersSchema,
  response: UserSchema,
})

export const optionsUsersHandler = defineHandler({ json: EmptySchema, response: EmptySchema })

export const getUsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  response: UserSchema,
})

export const deleteUsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  response: UserSchema,
})

export const optionsUsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const patchUsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  header: z.object({ 'content-type': z.string() }),
  json: PatchUserIdSchema,
  response: UserSchema,
})

export const getWorkflowsHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z.string().exactOptional(),
  }),
  response: WorkflowsSchema,
})

export const postWorkflowsHandler = defineHandler({
  header: z.object({ 'content-type': z.string() }),
  json: PostWorkflowsSchema,
  response: WorkflowSchema,
})

export const optionsWorkflowsHandler = defineHandler({ json: EmptySchema, response: EmptySchema })

export const getWorkflowsWorkflowIdHandler = defineHandler({
  param: z.object({ workflowId: z.string() }),
  response: WorkflowSchema,
})

export const deleteWorkflowsWorkflowIdHandler = defineHandler({
  param: z.object({ workflowId: z.string() }),
  response: WorkflowSchema,
})

export const optionsWorkflowsWorkflowIdHandler = defineHandler({
  param: z.object({ workflowId: z.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const patchWorkflowsWorkflowIdHandler = defineHandler({
  param: z.object({ workflowId: z.string() }),
  header: z.object({ 'content-type': z.string() }),
  json: PatchWorkflowIdSchema,
  response: WorkflowSchema,
})

export const getWorkflowsWorkflowIdExecutionsHandler = defineHandler({
  param: z.object({ workflowId: z.string() }),
  query: z.object({
    fromStartTime: z.string().exactOptional(),
    toStartTime: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
    order: z.string().exactOptional(),
    status: z.string().exactOptional(),
    maxResults: z.string().exactOptional(),
    sortBy: z.string().exactOptional(),
  }),
  response: WorkflowExecutionsSchema,
})

export const postWorkflowsWorkflowIdExecutionsHandler = defineHandler({
  param: z.object({ workflowId: z.string() }),
  header: z.object({ 'content-type': z.string() }),
  json: PostWorkflowExecutionsSchema,
  response: WorkflowExecutionSchema,
})

export const optionsWorkflowsWorkflowIdExecutionsHandler = defineHandler({
  param: z.object({ workflowId: z.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const getWorkflowsWorkflowIdExecutionsExecutionIdHandler = defineHandler({
  param: z.object({ executionId: z.string(), workflowId: z.string() }),
  response: WorkflowExecutionSchema,
})

export const deleteWorkflowsWorkflowIdExecutionsExecutionIdHandler = defineHandler({
  param: z.object({ executionId: z.string(), workflowId: z.string() }),
  response: WorkflowExecutionSchema,
})

export const optionsWorkflowsWorkflowIdExecutionsExecutionIdHandler = defineHandler({
  param: z.object({ executionId: z.string(), workflowId: z.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const patchWorkflowsWorkflowIdExecutionsExecutionIdHandler = defineHandler({
  param: z.object({ executionId: z.string(), workflowId: z.string() }),
  header: z.object({ 'content-type': z.string() }),
  json: PatchWorkflowExecutionIdSchema,
  response: WorkflowExecutionSchema,
})
