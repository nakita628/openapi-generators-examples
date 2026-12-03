import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AppClientSchema = v.strictObject({
  appClientId: v.pipe(v.string(), v.regex(/^las:app-client:[a-z0-9-_]+$/)),
  callbackUrls: v.nullable(
    v.array(v.pipe(v.string(), v.regex(/^http:\/\/localhost.*|^https:\/\/.*/))),
  ),
  clientId: v.string(),
  clientSecret: v.optional(v.string()),
  createdBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  createdTime: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
      ),
    ),
  ),
  defaultLoginUrl: v.nullable(v.pipe(v.string(), v.regex(/^http:\/\/localhost.*|^https:\/\/.*/))),
  description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  hasSecret: v.boolean(),
  loginUrls: v.nullable(
    v.array(v.pipe(v.string(), v.regex(/^http:\/\/localhost.*|^https:\/\/.*/))),
  ),
  logoutUrls: v.nullable(
    v.array(v.pipe(v.string(), v.regex(/^http:\/\/localhost.*|^https:\/\/.*/))),
  ),
  name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  updatedBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  updatedTime: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
      ),
    ),
  ),
})

export type AppClient = v.InferOutput<typeof AppClientSchema>

export const AppClientsSchema = v.strictObject({
  appClients: v.array(
    v.strictObject({
      appClientId: v.pipe(v.string(), v.regex(/^las:app-client:[a-z0-9-_]+$/)),
      callbackUrls: v.nullable(
        v.array(v.pipe(v.string(), v.regex(/^http:\/\/localhost.*|^https:\/\/.*/))),
      ),
      clientId: v.string(),
      clientSecret: v.optional(v.string()),
      createdBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      createdTime: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ),
      ),
      defaultLoginUrl: v.nullable(
        v.pipe(v.string(), v.regex(/^http:\/\/localhost.*|^https:\/\/.*/)),
      ),
      description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      hasSecret: v.boolean(),
      loginUrls: v.nullable(
        v.array(v.pipe(v.string(), v.regex(/^http:\/\/localhost.*|^https:\/\/.*/))),
      ),
      logoutUrls: v.nullable(
        v.array(v.pipe(v.string(), v.regex(/^http:\/\/localhost.*|^https:\/\/.*/))),
      ),
      name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      updatedBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      updatedTime: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ),
      ),
    }),
  ),
  nextToken: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
})

export type AppClients = v.InferOutput<typeof AppClientsSchema>

export const AssetSchema = v.strictObject({
  assetId: v.pipe(v.string(), v.regex(/^las:asset:[a-f0-9]{32}$/)),
  content: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  contentMD5: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  createdBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  createdTime: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
      ),
    ),
  ),
  description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  updatedBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  updatedTime: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
      ),
    ),
  ),
})

export type Asset = v.InferOutput<typeof AssetSchema>

export const AssetsSchema = v.strictObject({
  assets: v.array(
    v.strictObject({
      assetId: v.pipe(v.string(), v.regex(/^las:asset:[a-f0-9]{32}$/)),
      content: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      contentMD5: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      createdBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      createdTime: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ),
      ),
      description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      updatedBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      updatedTime: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ),
      ),
    }),
  ),
  nextToken: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
})

export type Assets = v.InferOutput<typeof AssetsSchema>

export const DataBundleSchema = v.strictObject({
  createdBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  createdTime: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
      ),
    ),
  ),
  dataBundleId: v.pipe(v.string(), v.regex(/^las:model-data-bundle:[a-f0-9]{32}$/)),
  datasets: v.array(
    v.strictObject({
      containsPersonallyIdentifiableInformation: v.boolean(),
      createdBy: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      createdTime: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
            ),
          ),
        ),
      ),
      datasetId: v.pipe(v.string(), v.regex(/^las:dataset:[a-f0-9]{32}$/)),
      description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      groundTruthSummary: v.optional(v.object({})),
      metadata: v.optional(v.nullable(v.object({}))),
      name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      numberOfDocuments: v.pipe(v.number(), v.integer(), v.minValue(0)),
      retentionInDays: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1825)),
      storageLocation: v.literal('EU'),
      updatedBy: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      updatedTime: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
            ),
          ),
        ),
      ),
      version: v.pipe(v.number(), v.integer(), v.minValue(0)),
    }),
  ),
  description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  modelId: v.pipe(v.string(), v.regex(/^las:model:[a-z0-9-_]+$/)),
  name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  retentionInDays: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
  status: v.picklist(['running', 'succeeded', 'failed']),
  summary: v.nullable(v.object({})),
  updatedBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  updatedTime: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
      ),
    ),
  ),
})

export type DataBundle = v.InferOutput<typeof DataBundleSchema>

export const DataBundlesSchema = v.strictObject({
  dataBundles: v.array(
    v.strictObject({
      createdBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      createdTime: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ),
      ),
      dataBundleId: v.pipe(v.string(), v.regex(/^las:model-data-bundle:[a-f0-9]{32}$/)),
      datasets: v.array(
        v.strictObject({
          containsPersonallyIdentifiableInformation: v.boolean(),
          createdBy: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
          createdTime: v.optional(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
                ),
              ),
            ),
          ),
          datasetId: v.pipe(v.string(), v.regex(/^las:dataset:[a-f0-9]{32}$/)),
          description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
          groundTruthSummary: v.optional(v.object({})),
          metadata: v.optional(v.nullable(v.object({}))),
          name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
          numberOfDocuments: v.pipe(v.number(), v.integer(), v.minValue(0)),
          retentionInDays: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1825)),
          storageLocation: v.literal('EU'),
          updatedBy: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
          updatedTime: v.optional(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
                ),
              ),
            ),
          ),
          version: v.pipe(v.number(), v.integer(), v.minValue(0)),
        }),
      ),
      description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      modelId: v.pipe(v.string(), v.regex(/^las:model:[a-z0-9-_]+$/)),
      name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      retentionInDays: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
      status: v.picklist(['running', 'succeeded', 'failed']),
      summary: v.nullable(v.object({})),
      updatedBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      updatedTime: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ),
      ),
    }),
  ),
  nextToken: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  status: v.optional(v.array(v.picklist(['running', 'succeeded', 'failed']))),
})

export type DataBundles = v.InferOutput<typeof DataBundlesSchema>

export const DatasetSchema = v.strictObject({
  containsPersonallyIdentifiableInformation: v.boolean(),
  createdBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  createdTime: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
      ),
    ),
  ),
  datasetId: v.pipe(v.string(), v.regex(/^las:dataset:[a-f0-9]{32}$/)),
  description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  groundTruthSummary: v.object({}),
  metadata: v.nullable(v.object({})),
  name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
  numberOfDocuments: v.pipe(v.number(), v.integer(), v.minValue(0)),
  retentionInDays: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1825)),
  storageLocation: v.literal('EU'),
  updatedBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  updatedTime: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
      ),
    ),
  ),
  version: v.pipe(v.number(), v.integer(), v.minValue(0)),
})

export type Dataset = v.InferOutput<typeof DatasetSchema>

export const DatasetsSchema = v.strictObject({
  datasets: v.array(
    v.strictObject({
      containsPersonallyIdentifiableInformation: v.boolean(),
      createdBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      createdTime: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ),
      ),
      datasetId: v.pipe(v.string(), v.regex(/^las:dataset:[a-f0-9]{32}$/)),
      description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      groundTruthSummary: v.object({}),
      metadata: v.nullable(v.object({})),
      name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      numberOfDocuments: v.pipe(v.number(), v.integer(), v.minValue(0)),
      retentionInDays: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1825)),
      storageLocation: v.literal('EU'),
      updatedBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      updatedTime: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ),
      ),
      version: v.pipe(v.number(), v.integer(), v.minValue(0)),
    }),
  ),
  nextToken: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
})

export type Datasets = v.InferOutput<typeof DatasetsSchema>

export const DeploymentEnvironmentSchema = v.strictObject({
  deploymentEnvironmentId: v.pipe(
    v.string(),
    v.regex(/^las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/),
  ),
  description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  modelDeploymentUnits: v.pipe(v.number(), v.integer(), v.minValue(0)),
  name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  organizationId: v.nullable(v.pipe(v.string(), v.regex(/^las:organization:[a-z0-9-_]+$/))),
  status: v.picklist(['available', 'unavailable']),
})

export type DeploymentEnvironment = v.InferOutput<typeof DeploymentEnvironmentSchema>

export const DeploymentEnvironmentsSchema = v.strictObject({
  deploymentEnvironments: v.array(
    v.strictObject({
      deploymentEnvironmentId: v.pipe(
        v.string(),
        v.regex(/^las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/),
      ),
      description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      modelDeploymentUnits: v.pipe(v.number(), v.integer(), v.minValue(0)),
      name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      organizationId: v.nullable(v.pipe(v.string(), v.regex(/^las:organization:[a-z0-9-_]+$/))),
      status: v.picklist(['available', 'unavailable']),
    }),
  ),
  nextToken: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
})

export type DeploymentEnvironments = v.InferOutput<typeof DeploymentEnvironmentsSchema>

type GroundTruthListType =
  | {
      label: string
      value: string | ({ [key: string]: unknown } | null) | boolean | number | GroundTruthListType
    }[]
  | {
      label: string
      value: string | ({ [key: string]: unknown } | null) | boolean | number | GroundTruthListType
    }[][]

export const GroundTruthListSchema: v.GenericSchema<GroundTruthListType> = v.union([
  v.array(
    v.strictObject({
      label: v.pipe(
        v.string(),
        v.regex(/^[0-9A-Za-z-_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(36),
      ),
      value: v.union([
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512)),
        v.nullable(v.any()),
        v.boolean(),
        v.number(),
        v.lazy(() => GroundTruthListSchema),
      ]),
    }),
  ),
  v.array(
    v.array(
      v.strictObject({
        label: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z-_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(36),
        ),
        value: v.union([
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512)),
          v.nullable(v.any()),
          v.boolean(),
          v.number(),
          v.lazy(() => GroundTruthListSchema),
        ]),
      }),
    ),
  ),
])

export type GroundTruthList = v.InferOutput<typeof GroundTruthListSchema>

export const DocumentSchema = v.strictObject({
  consentId: v.optional(v.pipe(v.string(), v.regex(/^las:consent:[a-f0-9]{32}$/))),
  content: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  contentMD5: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  contentType: v.picklist(['application/pdf', 'image/jpeg', 'image/png', 'image/tiff']),
  createdBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  createdTime: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
      ),
    ),
  ),
  datasetId: v.optional(v.pipe(v.string(), v.regex(/^las:dataset:[a-f0-9]{32}$/))),
  description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  documentId: v.pipe(v.string(), v.regex(/^las:document:[a-f0-9]{32}$/)),
  groundTruth: v.optional(
    v.array(
      v.strictObject({
        label: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z-_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(36),
        ),
        value: v.union([
          v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512))),
          v.nullable(v.boolean()),
          v.nullable(v.number()),
          v.nullable(GroundTruthListSchema),
        ]),
      }),
    ),
  ),
  metadata: v.nullable(v.object({})),
  name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  retentionInDays: v.pipe(v.number(), v.integer(), v.minValue(1)),
  updatedBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  updatedTime: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
      ),
    ),
  ),
})

export type Document = v.InferOutput<typeof DocumentSchema>

export const DocumentsSchema = v.strictObject({
  consentId: v.optional(v.array(v.pipe(v.string(), v.regex(/^las:consent:[a-f0-9]{32}$/)))),
  datasetId: v.optional(v.array(v.pipe(v.string(), v.regex(/^las:dataset:[a-f0-9]{32}$/)))),
  documents: v.array(
    v.strictObject({
      consentId: v.optional(v.pipe(v.string(), v.regex(/^las:consent:[a-f0-9]{32}$/))),
      content: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      contentMD5: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      contentType: v.picklist(['application/pdf', 'image/jpeg', 'image/png', 'image/tiff']),
      createdBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      createdTime: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ),
      ),
      datasetId: v.optional(v.pipe(v.string(), v.regex(/^las:dataset:[a-f0-9]{32}$/))),
      description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      documentId: v.pipe(v.string(), v.regex(/^las:document:[a-f0-9]{32}$/)),
      groundTruth: v.optional(
        v.array(
          v.strictObject({
            label: v.pipe(
              v.string(),
              v.regex(/^[0-9A-Za-z-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(36),
            ),
            value: v.union([
              v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512))),
              v.nullable(v.boolean()),
              v.nullable(v.number()),
              v.nullable(GroundTruthListSchema),
            ]),
          }),
        ),
      ),
      metadata: v.nullable(v.object({})),
      name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      retentionInDays: v.pipe(v.number(), v.integer(), v.minValue(1)),
      updatedBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      updatedTime: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ),
      ),
    }),
  ),
  nextToken: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  order: v.optional(v.picklist(['ascending', 'descending'])),
  sortBy: v.optional(v.literal('createdTime')),
})

export type Documents = v.InferOutput<typeof DocumentsSchema>

export const EmptySchema = v.object({})

export type Empty = v.InferOutput<typeof EmptySchema>

export const ErrorSchema = v.partial(v.object({ message: v.string() }))

export type Error = v.InferOutput<typeof ErrorSchema>

export const LogSchema = v.strictObject({
  events: v.optional(v.array(v.object({}))),
  logId: v.pipe(v.string(), v.regex(/^las:log:[a-f0-9]{32}$/)),
  startTime: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
      ),
    ),
  ),
  transitionExecutionId: v.nullable(
    v.pipe(v.string(), v.regex(/^las:transition-execution:[a-f0-9]{32}$/)),
  ),
  transitionId: v.nullable(
    v.union([
      v.pipe(v.string(), v.regex(/^las:transition:[a-f0-9]{32}$/)),
      v.pipe(v.string(), v.regex(/^las:transition:commons-[0-9A-Za-z-]+$/)),
    ]),
  ),
  workflowExecutionId: v.nullable(
    v.pipe(v.string(), v.regex(/^las:workflow-execution:[a-f0-9]{32}$/)),
  ),
  workflowId: v.nullable(v.pipe(v.string(), v.regex(/^las:workflow:[a-f0-9]{32}$/))),
})

export type Log = v.InferOutput<typeof LogSchema>

export const LogsSchema = v.strictObject({
  logs: v.array(
    v.strictObject({
      events: v.optional(v.array(v.object({}))),
      logId: v.pipe(v.string(), v.regex(/^las:log:[a-f0-9]{32}$/)),
      startTime: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ),
      ),
      transitionExecutionId: v.nullable(
        v.pipe(v.string(), v.regex(/^las:transition-execution:[a-f0-9]{32}$/)),
      ),
      transitionId: v.nullable(
        v.union([
          v.pipe(v.string(), v.regex(/^las:transition:[a-f0-9]{32}$/)),
          v.pipe(v.string(), v.regex(/^las:transition:commons-[0-9A-Za-z-]+$/)),
        ]),
      ),
      workflowExecutionId: v.nullable(
        v.pipe(v.string(), v.regex(/^las:workflow-execution:[a-f0-9]{32}$/)),
      ),
      workflowId: v.nullable(v.pipe(v.string(), v.regex(/^las:workflow:[a-f0-9]{32}$/))),
    }),
  ),
  nextToken: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  order: v.optional(v.picklist(['ascending', 'descending'])),
  transitionExecutionId: v.optional(
    v.pipe(v.string(), v.regex(/^las:transition-execution:[a-f0-9]{32}$/)),
  ),
  transitionId: v.optional(
    v.union([
      v.pipe(v.string(), v.regex(/^las:transition:[a-f0-9]{32}$/)),
      v.pipe(v.string(), v.regex(/^las:transition:commons-[0-9A-Za-z-]+$/)),
    ]),
  ),
  workflowExecutionId: v.optional(
    v.pipe(v.string(), v.regex(/^las:workflow-execution:[a-f0-9]{32}$/)),
  ),
  workflowId: v.optional(v.pipe(v.string(), v.regex(/^las:workflow:[a-f0-9]{32}$/))),
})

export type Logs = v.InferOutput<typeof LogsSchema>

export const ModelSchema = v.strictObject({
  createdBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  createdTime: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
      ),
    ),
  ),
  description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  fieldConfig: v.nullable(
    v.record(
      v.string(),
      v.union([
        v.object({
          description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
          enum: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/),
                  v.minCodePoints(1),
                  v.maxCodePoints(512),
                ),
              ),
              v.minLength(1),
              v.maxLength(500),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          maxLength: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(512))),
          type: v.picklist(['amount', 'date', 'digits', 'enum', 'numeric', 'string']),
        }),
        v.object({
          fields: v.record(
            v.string(),
            v.object({
              description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
              enum: v.optional(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/),
                      v.minCodePoints(1),
                      v.maxCodePoints(512),
                    ),
                  ),
                  v.minLength(1),
                  v.maxLength(500),
                  v.check((input) => new Set(input).size === input.length),
                ),
              ),
              maxLength: v.optional(
                v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(512)),
              ),
              type: v.picklist(['amount', 'date', 'digits', 'enum', 'numeric', 'string']),
            }),
          ),
          type: v.literal('lines'),
        }),
      ]),
    ),
  ),
  height: v.pipe(v.number(), v.integer(), v.minValue(97), v.maxValue(1921)),
  metadata: v.nullable(v.object({})),
  modelId: v.pipe(v.string(), v.regex(/^las:model:[a-z0-9-_]+$/)),
  name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  numberOfDataBundles: v.pipe(v.number(), v.integer(), v.minValue(0)),
  numberOfRunningTrainings: v.pipe(v.number(), v.integer(), v.minValue(0)),
  organizationId: v.pipe(v.string(), v.regex(/^las:organization:[a-z0-9-_]+$/)),
  postprocessConfig: v.optional(
    v.union([
      v.strictObject({ strategy: v.literal('BEST_FIRST') }),
      v.strictObject({
        parameters: v.object({
          collapse: v.optional(v.boolean()),
          n: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3)),
        }),
        strategy: v.literal('BEST_N_PAGES'),
      }),
    ]),
  ),
  preprocessConfig: v.strictObject({
    autoRotate: v.boolean(),
    imageQuality: v.picklist(['LOW', 'HIGH']),
    maxPages: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3)),
  }),
  status: v.picklist(['active', 'inactive']),
  trainingId: v.nullable(v.pipe(v.string(), v.regex(/^las:model-training:[a-f0-9]{32}$/))),
  updatedBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  updatedTime: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
      ),
    ),
  ),
  width: v.pipe(v.number(), v.integer(), v.minValue(97), v.maxValue(1921)),
})

export type Model = v.InferOutput<typeof ModelSchema>

export const ModelsSchema = v.strictObject({
  models: v.array(
    v.strictObject({
      createdBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      createdTime: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ),
      ),
      description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      fieldConfig: v.nullable(
        v.record(
          v.string(),
          v.union([
            v.object({
              description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
              enum: v.optional(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/),
                      v.minCodePoints(1),
                      v.maxCodePoints(512),
                    ),
                  ),
                  v.minLength(1),
                  v.maxLength(500),
                  v.check((input) => new Set(input).size === input.length),
                ),
              ),
              maxLength: v.optional(
                v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(512)),
              ),
              type: v.picklist(['amount', 'date', 'digits', 'enum', 'numeric', 'string']),
            }),
            v.object({
              fields: v.record(
                v.string(),
                v.object({
                  description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
                  enum: v.optional(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/),
                          v.minCodePoints(1),
                          v.maxCodePoints(512),
                        ),
                      ),
                      v.minLength(1),
                      v.maxLength(500),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                  ),
                  maxLength: v.optional(
                    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(512)),
                  ),
                  type: v.picklist(['amount', 'date', 'digits', 'enum', 'numeric', 'string']),
                }),
              ),
              type: v.literal('lines'),
            }),
          ]),
        ),
      ),
      height: v.pipe(v.number(), v.integer(), v.minValue(97), v.maxValue(1921)),
      metadata: v.nullable(v.object({})),
      modelId: v.pipe(v.string(), v.regex(/^las:model:[a-z0-9-_]+$/)),
      name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      numberOfDataBundles: v.pipe(v.number(), v.integer(), v.minValue(0)),
      numberOfRunningTrainings: v.pipe(v.number(), v.integer(), v.minValue(0)),
      organizationId: v.pipe(v.string(), v.regex(/^las:organization:[a-z0-9-_]+$/)),
      postprocessConfig: v.optional(
        v.union([
          v.strictObject({ strategy: v.literal('BEST_FIRST') }),
          v.strictObject({
            parameters: v.object({
              collapse: v.optional(v.boolean()),
              n: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3)),
            }),
            strategy: v.literal('BEST_N_PAGES'),
          }),
        ]),
      ),
      preprocessConfig: v.strictObject({
        autoRotate: v.boolean(),
        imageQuality: v.picklist(['LOW', 'HIGH']),
        maxPages: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3)),
      }),
      status: v.picklist(['active', 'inactive']),
      trainingId: v.nullable(v.pipe(v.string(), v.regex(/^las:model-training:[a-f0-9]{32}$/))),
      updatedBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      updatedTime: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ),
      ),
      width: v.pipe(v.number(), v.integer(), v.minValue(97), v.maxValue(1921)),
    }),
  ),
  nextToken: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
})

export type Models = v.InferOutput<typeof ModelsSchema>

export const OrganizationSchema = v.strictObject({
  clientId: v.optional(v.nullable(v.pipe(v.string(), v.regex(/^[0-9a-z]+$/)))),
  deploymentsAllowed: v.optional(v.object({})),
  deploymentsCreated: v.optional(v.object({})),
  description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  documentRetentionInDays: v.pipe(v.number(), v.integer(), v.minValue(1)),
  monthlyNumberOfActiveModelsUsed: v.pipe(v.number(), v.integer(), v.minValue(0)),
  monthlyNumberOfDataBundlesAllowed: v.pipe(v.number(), v.integer(), v.minValue(0)),
  monthlyNumberOfDataBundlesCreated: v.pipe(v.number(), v.integer(), v.minValue(0)),
  monthlyNumberOfDocumentsAllowed: v.pipe(v.number(), v.integer(), v.minValue(0)),
  monthlyNumberOfDocumentsCreated: v.pipe(v.number(), v.integer(), v.minValue(0)),
  monthlyNumberOfFieldPredictionsUsed: v.pipe(v.number(), v.integer(), v.minValue(0)),
  monthlyNumberOfGpuHoursUsed: v.pipe(v.number(), v.minValue(0)),
  monthlyNumberOfModelDeploymentUnitsUsed: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(0)),
  ),
  monthlyNumberOfPredictionsAllowed: v.pipe(v.number(), v.integer(), v.minValue(0)),
  monthlyNumberOfPredictionsCreated: v.pipe(v.number(), v.integer(), v.minValue(0)),
  monthlyNumberOfTrainingsAllowed: v.pipe(v.number(), v.integer(), v.minValue(0)),
  monthlyNumberOfTrainingsCreated: v.pipe(v.number(), v.integer(), v.minValue(0)),
  monthlyNumberOfTransitionExecutionsAllowed: v.pipe(v.number(), v.integer(), v.minValue(0)),
  monthlyNumberOfTransitionExecutionsCreated: v.pipe(v.number(), v.integer(), v.minValue(0)),
  monthlyNumberOfWorkflowExecutionsAllowed: v.pipe(v.number(), v.integer(), v.minValue(0)),
  monthlyNumberOfWorkflowExecutionsCreated: v.pipe(v.number(), v.integer(), v.minValue(0)),
  monthlyUsageSummary: v.object({}),
  name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  numberOfAppClientsAllowed: v.pipe(v.number(), v.integer(), v.minValue(0)),
  numberOfAppClientsCreated: v.pipe(v.number(), v.integer(), v.minValue(0)),
  numberOfAssetsAllowed: v.pipe(v.number(), v.integer(), v.minValue(0)),
  numberOfAssetsCreated: v.pipe(v.number(), v.integer(), v.minValue(0)),
  numberOfDatasetsAllowed: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
  numberOfDatasetsCreated: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
  numberOfModelsAllowed: v.pipe(v.number(), v.integer(), v.minValue(0)),
  numberOfModelsCreated: v.pipe(v.number(), v.integer(), v.minValue(0)),
  numberOfSecretsAllowed: v.pipe(v.number(), v.integer(), v.minValue(0)),
  numberOfSecretsCreated: v.pipe(v.number(), v.integer(), v.minValue(0)),
  numberOfTransitionsAllowed: v.pipe(v.number(), v.integer(), v.minValue(0)),
  numberOfTransitionsCreated: v.pipe(v.number(), v.integer(), v.minValue(0)),
  numberOfUsersAllowed: v.pipe(v.number(), v.integer(), v.minValue(0)),
  numberOfUsersCreated: v.pipe(v.number(), v.integer(), v.minValue(0)),
  numberOfWorkflowsAllowed: v.pipe(v.number(), v.integer(), v.minValue(0)),
  numberOfWorkflowsCreated: v.pipe(v.number(), v.integer(), v.minValue(0)),
  organizationId: v.pipe(v.string(), v.regex(/^las:organization:[a-z0-9-_]+$/)),
  paymentMethodId: v.nullable(v.pipe(v.string(), v.regex(/^las:payment-method:[a-f0-9]{32}$/))),
  planId: v.nullable(
    v.pipe(
      v.string(),
      v.regex(/^(|las:organization:[a-z0-9-_]+\/)las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/),
    ),
  ),
  updatedBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  updatedTime: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
      ),
    ),
  ),
})

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const OrganizationsSchema = v.strictObject({
  nextToken: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  organizations: v.array(
    v.strictObject({
      clientId: v.optional(v.nullable(v.pipe(v.string(), v.regex(/^[0-9a-z]+$/)))),
      deploymentsAllowed: v.optional(v.object({})),
      deploymentsCreated: v.optional(v.object({})),
      description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      documentRetentionInDays: v.pipe(v.number(), v.integer(), v.minValue(1)),
      monthlyNumberOfActiveModelsUsed: v.pipe(v.number(), v.integer(), v.minValue(0)),
      monthlyNumberOfDataBundlesAllowed: v.pipe(v.number(), v.integer(), v.minValue(0)),
      monthlyNumberOfDataBundlesCreated: v.pipe(v.number(), v.integer(), v.minValue(0)),
      monthlyNumberOfDocumentsAllowed: v.pipe(v.number(), v.integer(), v.minValue(0)),
      monthlyNumberOfDocumentsCreated: v.pipe(v.number(), v.integer(), v.minValue(0)),
      monthlyNumberOfFieldPredictionsUsed: v.pipe(v.number(), v.integer(), v.minValue(0)),
      monthlyNumberOfGpuHoursUsed: v.pipe(v.number(), v.minValue(0)),
      monthlyNumberOfModelDeploymentUnitsUsed: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
      ),
      monthlyNumberOfPredictionsAllowed: v.pipe(v.number(), v.integer(), v.minValue(0)),
      monthlyNumberOfPredictionsCreated: v.pipe(v.number(), v.integer(), v.minValue(0)),
      monthlyNumberOfTrainingsAllowed: v.pipe(v.number(), v.integer(), v.minValue(0)),
      monthlyNumberOfTrainingsCreated: v.pipe(v.number(), v.integer(), v.minValue(0)),
      monthlyNumberOfTransitionExecutionsAllowed: v.pipe(v.number(), v.integer(), v.minValue(0)),
      monthlyNumberOfTransitionExecutionsCreated: v.pipe(v.number(), v.integer(), v.minValue(0)),
      monthlyNumberOfWorkflowExecutionsAllowed: v.pipe(v.number(), v.integer(), v.minValue(0)),
      monthlyNumberOfWorkflowExecutionsCreated: v.pipe(v.number(), v.integer(), v.minValue(0)),
      monthlyUsageSummary: v.object({}),
      name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      numberOfAppClientsAllowed: v.pipe(v.number(), v.integer(), v.minValue(0)),
      numberOfAppClientsCreated: v.pipe(v.number(), v.integer(), v.minValue(0)),
      numberOfAssetsAllowed: v.pipe(v.number(), v.integer(), v.minValue(0)),
      numberOfAssetsCreated: v.pipe(v.number(), v.integer(), v.minValue(0)),
      numberOfDatasetsAllowed: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
      numberOfDatasetsCreated: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
      numberOfModelsAllowed: v.pipe(v.number(), v.integer(), v.minValue(0)),
      numberOfModelsCreated: v.pipe(v.number(), v.integer(), v.minValue(0)),
      numberOfSecretsAllowed: v.pipe(v.number(), v.integer(), v.minValue(0)),
      numberOfSecretsCreated: v.pipe(v.number(), v.integer(), v.minValue(0)),
      numberOfTransitionsAllowed: v.pipe(v.number(), v.integer(), v.minValue(0)),
      numberOfTransitionsCreated: v.pipe(v.number(), v.integer(), v.minValue(0)),
      numberOfUsersAllowed: v.pipe(v.number(), v.integer(), v.minValue(0)),
      numberOfUsersCreated: v.pipe(v.number(), v.integer(), v.minValue(0)),
      numberOfWorkflowsAllowed: v.pipe(v.number(), v.integer(), v.minValue(0)),
      numberOfWorkflowsCreated: v.pipe(v.number(), v.integer(), v.minValue(0)),
      organizationId: v.pipe(v.string(), v.regex(/^las:organization:[a-z0-9-_]+$/)),
      paymentMethodId: v.nullable(v.pipe(v.string(), v.regex(/^las:payment-method:[a-f0-9]{32}$/))),
      planId: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(|las:organization:[a-z0-9-_]+\/)las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/,
          ),
        ),
      ),
      updatedBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      updatedTime: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ),
      ),
    }),
  ),
})

export type Organizations = v.InferOutput<typeof OrganizationsSchema>

export const PatchAppClientIdSchema = v.pipe(
  v.partial(
    v.strictObject({
      defaultLoginUrl: v.pipe(v.string(), v.regex(/^http:\/\/localhost.*|^https:\/\/.*/)),
      description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      loginUrls: v.array(v.pipe(v.string(), v.regex(/^http:\/\/localhost.*|^https:\/\/.*/))),
      name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type PatchAppClientId = v.InferOutput<typeof PatchAppClientIdSchema>

export const PatchAssetIdSchema = v.pipe(
  v.partial(
    v.strictObject({
      content: v.pipe(v.string(), v.minCodePoints(1)),
      description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type PatchAssetId = v.InferOutput<typeof PatchAssetIdSchema>

export const PatchDataBundleIdSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type PatchDataBundleId = v.InferOutput<typeof PatchDataBundleIdSchema>

export const PatchDatasetIdSchema = v.pipe(
  v.partial(
    v.strictObject({
      containsPersonallyIdentifiableInformation: v.boolean(),
      description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      metadata: v.object({}),
      name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      retentionInDays: v.pipe(v.number(), v.integer(), v.minValue(1)),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type PatchDatasetId = v.InferOutput<typeof PatchDatasetIdSchema>

export const PatchDocumentIdSchema = v.pipe(
  v.partial(
    v.strictObject({
      datasetId: v.pipe(v.string(), v.regex(/^las:dataset:[a-f0-9]{32}$/)),
      description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      groundTruth: v.nullable(
        v.array(
          v.strictObject({
            label: v.pipe(
              v.string(),
              v.regex(/^[0-9A-Za-z-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(36),
            ),
            value: v.union([
              v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512))),
              v.nullable(v.boolean()),
              v.nullable(v.number()),
              v.nullable(GroundTruthListSchema),
            ]),
          }),
        ),
      ),
      metadata: v.object({}),
      name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      retentionInDays: v.pipe(v.number(), v.integer(), v.minValue(1)),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type PatchDocumentId = v.InferOutput<typeof PatchDocumentIdSchema>

export const PatchModelIdSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      fieldConfig: v.record(
        v.string(),
        v.union([
          v.object({
            description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
            enum: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/),
                    v.minCodePoints(1),
                    v.maxCodePoints(512),
                  ),
                ),
                v.minLength(1),
                v.maxLength(500),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            maxLength: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(512))),
            type: v.picklist(['amount', 'date', 'digits', 'enum', 'numeric', 'string']),
          }),
          v.object({
            fields: v.record(
              v.string(),
              v.object({
                description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
                enum: v.optional(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/),
                        v.minCodePoints(1),
                        v.maxCodePoints(512),
                      ),
                    ),
                    v.minLength(1),
                    v.maxLength(500),
                    v.check((input) => new Set(input).size === input.length),
                  ),
                ),
                maxLength: v.optional(
                  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(512)),
                ),
                type: v.picklist(['amount', 'date', 'digits', 'enum', 'numeric', 'string']),
              }),
            ),
            type: v.literal('lines'),
          }),
        ]),
      ),
      height: v.pipe(v.number(), v.integer(), v.minValue(97), v.maxValue(1921)),
      metadata: v.object({}),
      name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      postprocessConfig: v.union([
        v.strictObject({ strategy: v.literal('BEST_FIRST') }),
        v.strictObject({
          parameters: v.object({
            collapse: v.optional(v.boolean()),
            n: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3)),
          }),
          strategy: v.literal('BEST_N_PAGES'),
        }),
      ]),
      preprocessConfig: v.strictObject({
        autoRotate: v.boolean(),
        imageQuality: v.picklist(['LOW', 'HIGH']),
        maxPages: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3)),
      }),
      trainingId: v.nullable(v.pipe(v.string(), v.regex(/^las:model-training:[a-f0-9]{32}$/))),
      width: v.pipe(v.number(), v.integer(), v.minValue(97), v.maxValue(1921)),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type PatchModelId = v.InferOutput<typeof PatchModelIdSchema>

export const PatchOrganizationIdSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      paymentMethodId: v.pipe(v.string(), v.regex(/^las:payment-method:[a-f0-9]{32}$/)),
      planId: v.pipe(
        v.string(),
        v.regex(/^(|las:organization:[a-z0-9-_]+\/)las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/),
      ),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type PatchOrganizationId = v.InferOutput<typeof PatchOrganizationIdSchema>

export const PatchPaymentMethodIdSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      stripeSetupIntentSecret: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type PatchPaymentMethodId = v.InferOutput<typeof PatchPaymentMethodIdSchema>

export const PatchSecretIdSchema = v.pipe(
  v.partial(
    v.strictObject({
      data: v.object({}),
      description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type PatchSecretId = v.InferOutput<typeof PatchSecretIdSchema>

export const PatchTrainingIdSchema = v.pipe(
  v.partial(
    v.strictObject({
      deploymentEnvironmentId: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(|las:organization:[a-z0-9-_]+\/)las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/,
          ),
        ),
      ),
      description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      metadata: v.object({}),
      name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      status: v.literal('cancelled'),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type PatchTrainingId = v.InferOutput<typeof PatchTrainingIdSchema>

export const PatchTransistionExecutionIdSchema = v.union([
  v.partial(v.object({ status: v.literal('succeeded') })),
  v.partial(v.object({ status: v.picklist(['failed', 'rejected', 'retry']) })),
])

export type PatchTransistionExecutionId = v.InferOutput<typeof PatchTransistionExecutionIdSchema>

export const PatchTransitionIdSchema = v.pipe(
  v.partial(
    v.strictObject({
      assets: v.pipe(
        v.partial(
          v.looseObject({
            jsRemoteComponent: v.pipe(v.string(), v.regex(/^las:asset:[a-f0-9]{32}$/)),
          }),
        ),
        v.check((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['jsRemoteComponent'].includes(key) ||
              v.safeParse(v.pipe(v.string(), v.regex(/^las:asset:[a-f0-9]{32}$/)), value).success,
          ),
        ),
      ),
      description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      environment: v.record(v.string(), v.string()),
      environmentSecrets: v.array(v.pipe(v.string(), v.regex(/^las:secret:[a-f0-9]{32}$/))),
      inputJsonSchema: v.object({}),
      name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      outputJsonSchema: v.object({}),
      parameters: v.union([
        v.partial(
          v.strictObject({
            cpu: v.union([v.literal(256), v.literal(512), v.literal(1024)]),
            environment: v.nullable(v.record(v.string(), v.string())),
            environmentSecrets: v.nullable(
              v.array(v.pipe(v.string(), v.regex(/^las:secret:[a-f0-9]{32}$/))),
            ),
            imageUrl: v.string(),
            memory: v.union([
              v.literal(512),
              v.literal(1024),
              v.literal(2048),
              v.literal(4096),
              v.literal(8192),
            ]),
            secretId: v.nullable(v.pipe(v.string(), v.regex(/^las:secret:[a-f0-9]{32}$/))),
          }),
        ),
        v.partial(
          v.strictObject({
            assets: v.pipe(
              v.partial(
                v.looseObject({
                  jsRemoteComponent: v.pipe(v.string(), v.regex(/^las:asset:[a-f0-9]{32}$/)),
                }),
              ),
              v.check((input) =>
                Object.entries(input).every(
                  ([key, value]) =>
                    ['jsRemoteComponent'].includes(key) ||
                    v.safeParse(v.pipe(v.string(), v.regex(/^las:asset:[a-f0-9]{32}$/)), value)
                      .success,
                ),
              ),
            ),
          }),
        ),
      ]),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type PatchTransitionId = v.InferOutput<typeof PatchTransitionIdSchema>

export const PatchUserIdSchema = v.pipe(
  v.partial(
    v.strictObject({
      avatar: v.nullable(v.pipe(v.string(), v.maxCodePoints(131072))),
      metadata: v.object({}),
      name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type PatchUserId = v.InferOutput<typeof PatchUserIdSchema>

export const PatchWorkflowExecutionIdSchema = v.strictObject({
  nextTransitionId: v.union([
    v.pipe(v.string(), v.regex(/^las:transition:[a-f0-9]{32}$/)),
    v.pipe(v.string(), v.regex(/^las:transition:commons-[0-9A-Za-z-]+$/)),
  ]),
})

export type PatchWorkflowExecutionId = v.InferOutput<typeof PatchWorkflowExecutionIdSchema>

export const PatchWorkflowIdSchema = v.pipe(
  v.partial(
    v.strictObject({
      completedConfig: v.strictObject({
        environment: v.optional(v.record(v.string(), v.string())),
        environmentSecrets: v.optional(
          v.array(v.pipe(v.string(), v.regex(/^las:secret:[a-f0-9]{32}$/))),
        ),
        imageUrl: v.string(),
        secretId: v.optional(v.pipe(v.string(), v.regex(/^las:secret:[a-f0-9]{32}$/))),
      }),
      description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      errorConfig: v.partial(
        v.strictObject({
          email: v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
          ),
          manualRetry: v.boolean(),
        }),
      ),
      name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type PatchWorkflowId = v.InferOutput<typeof PatchWorkflowIdSchema>

export const PaymentMethodSchema = v.strictObject({
  createdBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  createdTime: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
      ),
    ),
  ),
  description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  details: v.nullable(v.object({})),
  name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  paymentMethodId: v.pipe(v.string(), v.regex(/^las:payment-method:[a-f0-9]{32}$/)),
  stripePublishableKey: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
  stripeSetupIntentSecret: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
  updatedBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  updatedTime: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
      ),
    ),
  ),
})

export type PaymentMethod = v.InferOutput<typeof PaymentMethodSchema>

export const PaymentMethodsSchema = v.strictObject({
  nextToken: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  paymentMethods: v.array(
    v.strictObject({
      createdBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      createdTime: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ),
      ),
      description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      details: v.nullable(v.object({})),
      name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      paymentMethodId: v.pipe(v.string(), v.regex(/^las:payment-method:[a-f0-9]{32}$/)),
      stripePublishableKey: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      stripeSetupIntentSecret: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      updatedBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      updatedTime: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ),
      ),
    }),
  ),
})

export type PaymentMethods = v.InferOutput<typeof PaymentMethodsSchema>

export const PlanSchema = v.strictObject({
  activeModels: v.optional(v.nullable(v.object({}))),
  available: v.boolean(),
  currency: v.picklist(['USD', 'EUR', 'NOK']),
  description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
  fieldPredictions: v.optional(v.nullable(v.object({}))),
  gpuHours: v.optional(v.nullable(v.object({}))),
  latest: v.pipe(v.number(), v.integer(), v.minValue(1)),
  license: v.optional(v.nullable(v.object({}))),
  modelDeploymentUnits: v.optional(v.nullable(v.object({}))),
  name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  organizationId: v.nullable(v.pipe(v.string(), v.regex(/^las:organization:[a-z0-9-_]+$/))),
  planId: v.pipe(v.string(), v.regex(/^las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/)),
})

export type Plan = v.InferOutput<typeof PlanSchema>

export const PlansSchema = v.strictObject({
  nextToken: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  plans: v.array(
    v.strictObject({
      activeModels: v.optional(v.nullable(v.object({}))),
      available: v.boolean(),
      currency: v.picklist(['USD', 'EUR', 'NOK']),
      description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      fieldPredictions: v.optional(v.nullable(v.object({}))),
      gpuHours: v.optional(v.nullable(v.object({}))),
      latest: v.pipe(v.number(), v.integer(), v.minValue(1)),
      license: v.optional(v.nullable(v.object({}))),
      modelDeploymentUnits: v.optional(v.nullable(v.object({}))),
      name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      organizationId: v.nullable(v.pipe(v.string(), v.regex(/^las:organization:[a-z0-9-_]+$/))),
      planId: v.pipe(v.string(), v.regex(/^las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/)),
    }),
  ),
})

export type Plans = v.InferOutput<typeof PlansSchema>

export const PostAppClientsSchema = v.strictObject({
  callbackUrls: v.optional(
    v.array(v.pipe(v.string(), v.regex(/^http:\/\/localhost.*|^https:\/\/.*/))),
  ),
  defaultLoginUrl: v.optional(v.pipe(v.string(), v.regex(/^http:\/\/localhost.*|^https:\/\/.*/))),
  description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
  generateSecret: v.optional(v.boolean(), true),
  loginUrls: v.optional(
    v.array(v.pipe(v.string(), v.regex(/^http:\/\/localhost.*|^https:\/\/.*/))),
  ),
  logoutUrls: v.optional(
    v.array(v.pipe(v.string(), v.regex(/^http:\/\/localhost.*|^https:\/\/.*/))),
  ),
  name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
})

export type PostAppClients = v.InferOutput<typeof PostAppClientsSchema>

export const PostAssetsSchema = v.strictObject({
  content: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(6250000)),
  description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
  name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
})

export type PostAssets = v.InferOutput<typeof PostAssetsSchema>

export const PostDataBundlesSchema = v.partial(
  v.strictObject({
    datasetIds: v.pipe(
      v.array(v.pipe(v.string(), v.regex(/^las:dataset:[a-f0-9]{32}$/))),
      v.minLength(1),
    ),
    description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
    name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  }),
)

export type PostDataBundles = v.InferOutput<typeof PostDataBundlesSchema>

export const PostDatasetsSchema = v.partial(
  v.strictObject({
    containsPersonallyIdentifiableInformation: v.boolean(),
    description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
    metadata: v.object({}),
    name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
    retentionInDays: v.pipe(v.number(), v.integer(), v.minValue(1)),
  }),
)

export type PostDatasets = v.InferOutput<typeof PostDatasetsSchema>

export const PostDocumentsSchema = v.strictObject({
  consentId: v.optional(v.pipe(v.string(), v.regex(/^las:consent:[a-f0-9]{32}$/))),
  content: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(6250000)),
  contentType: v.nullable(v.picklist(['application/pdf', 'image/jpeg', 'image/png', 'image/tiff'])),
  datasetId: v.optional(v.pipe(v.string(), v.regex(/^las:dataset:[a-f0-9]{32}$/))),
  description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
  groundTruth: v.optional(
    v.array(
      v.strictObject({
        label: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z-_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(36),
        ),
        value: v.union([
          v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512))),
          v.nullable(v.boolean()),
          v.nullable(v.number()),
          v.nullable(GroundTruthListSchema),
        ]),
      }),
    ),
  ),
  metadata: v.optional(v.object({})),
  name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
  retentionInDays: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
})

export type PostDocuments = v.InferOutput<typeof PostDocumentsSchema>

export const PostHeartbeatsSchema = v.object({})

export type PostHeartbeats = v.InferOutput<typeof PostHeartbeatsSchema>

export const PostModelsSchema = v.strictObject({
  description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
  fieldConfig: v.record(
    v.string(),
    v.union([
      v.object({
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        enum: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/),
                v.minCodePoints(1),
                v.maxCodePoints(512),
              ),
            ),
            v.minLength(1),
            v.maxLength(500),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        maxLength: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(512))),
        type: v.picklist(['amount', 'date', 'digits', 'enum', 'numeric', 'string']),
      }),
      v.object({
        fields: v.record(
          v.string(),
          v.object({
            description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
            enum: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/),
                    v.minCodePoints(1),
                    v.maxCodePoints(512),
                  ),
                ),
                v.minLength(1),
                v.maxLength(500),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            maxLength: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(512))),
            type: v.picklist(['amount', 'date', 'digits', 'enum', 'numeric', 'string']),
          }),
        ),
        type: v.literal('lines'),
      }),
    ]),
  ),
  height: v.optional(v.pipe(v.number(), v.integer(), v.minValue(97), v.maxValue(1921))),
  metadata: v.optional(v.object({})),
  name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
  postprocessConfig: v.optional(
    v.union([
      v.strictObject({ strategy: v.literal('BEST_FIRST') }),
      v.strictObject({
        parameters: v.object({
          collapse: v.optional(v.boolean()),
          n: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3)),
        }),
        strategy: v.literal('BEST_N_PAGES'),
      }),
    ]),
  ),
  preprocessConfig: v.optional(
    v.strictObject({
      autoRotate: v.boolean(),
      imageQuality: v.picklist(['LOW', 'HIGH']),
      maxPages: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3)),
    }),
  ),
  width: v.optional(v.pipe(v.number(), v.integer(), v.minValue(97), v.maxValue(1921))),
})

export type PostModels = v.InferOutput<typeof PostModelsSchema>

export const PostOrganizationsSchema = v.partial(
  v.strictObject({ name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))) }),
)

export type PostOrganizations = v.InferOutput<typeof PostOrganizationsSchema>

export const PostPaymentMethodsSchema = v.partial(
  v.strictObject({
    description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
    name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  }),
)

export type PostPaymentMethods = v.InferOutput<typeof PostPaymentMethodsSchema>

export const PostPredictionsSchema = v.strictObject({
  autoRotate: v.optional(v.boolean()),
  documentId: v.pipe(v.string(), v.regex(/^las:document:[a-f0-9]{32}$/)),
  imageQuality: v.optional(v.picklist(['LOW', 'HIGH'])),
  maxPages: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3))),
  modelId: v.pipe(v.string(), v.regex(/^(|las:organization:[a-z0-9-_]+\/)las:model:[a-z0-9-_]+$/)),
  postprocessConfig: v.optional(
    v.union([
      v.strictObject({ strategy: v.literal('BEST_FIRST') }),
      v.strictObject({
        parameters: v.object({
          collapse: v.optional(v.boolean()),
          n: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3)),
        }),
        strategy: v.literal('BEST_N_PAGES'),
      }),
    ]),
  ),
  rotation: v.optional(v.union([v.literal(0), v.literal(90), v.literal(180), v.literal(270)])),
  trainingId: v.optional(v.pipe(v.string(), v.regex(/^las:model-training:[a-f0-9]{32}$/))),
})

export type PostPredictions = v.InferOutput<typeof PostPredictionsSchema>

export const PostSecretsSchema = v.strictObject({
  data: v.object({}),
  description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
  name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
})

export type PostSecrets = v.InferOutput<typeof PostSecretsSchema>

export const PostSignUpSchema = v.strictObject({
  email: v.pipe(
    v.string(),
    v.regex(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
  ),
  name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
  password: v.pipe(
    v.string(),
    v.regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[\^$*.\[\]{}\(\)?\-"!@#%&\/,><':;|_~`])\S{8,99}$/,
    ),
  ),
  reCaptchaResponse: v.string(),
})

export type PostSignUp = v.InferOutput<typeof PostSignUpSchema>

export const PostTrainingsSchema = v.partial(
  v.strictObject({
    dataBundleIds: v.pipe(
      v.array(v.pipe(v.string(), v.regex(/^las:model-data-bundle:[a-f0-9]{32}$/))),
      v.minLength(1),
    ),
    dataScientistAssistance: v.boolean(),
    description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
    instanceType: v.nullable(v.picklist(['small-gpu', 'medium-gpu', 'large-gpu'])),
    metadata: v.object({}),
    name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
    warmStartConfig: v.strictObject({
      trainingId: v.pipe(v.string(), v.regex(/^las:model-training:[a-f0-9]{32}$/)),
    }),
  }),
)

export type PostTrainings = v.InferOutput<typeof PostTrainingsSchema>

export const PostTransitionExecutionSchema = v.object({})

export type PostTransitionExecution = v.InferOutput<typeof PostTransitionExecutionSchema>

export const PostTransitionsSchema = v.strictObject({
  description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
  inputJsonSchema: v.optional(v.object({})),
  name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
  outputJsonSchema: v.optional(v.object({})),
  parameters: v.optional(
    v.union([
      v.strictObject({
        cpu: v.optional(v.union([v.literal(256), v.literal(512), v.literal(1024)])),
        environment: v.optional(v.record(v.string(), v.string())),
        environmentSecrets: v.optional(
          v.array(v.pipe(v.string(), v.regex(/^las:secret:[a-f0-9]{32}$/))),
        ),
        imageUrl: v.string(),
        memory: v.optional(
          v.union([
            v.literal(512),
            v.literal(1024),
            v.literal(2048),
            v.literal(4096),
            v.literal(8192),
          ]),
        ),
        secretId: v.optional(v.pipe(v.string(), v.regex(/^las:secret:[a-f0-9]{32}$/))),
      }),
      v.partial(
        v.strictObject({
          assets: v.pipe(
            v.partial(
              v.looseObject({
                jsRemoteComponent: v.pipe(v.string(), v.regex(/^las:asset:[a-f0-9]{32}$/)),
              }),
            ),
            v.check((input) =>
              Object.entries(input).every(
                ([key, value]) =>
                  ['jsRemoteComponent'].includes(key) ||
                  v.safeParse(v.pipe(v.string(), v.regex(/^las:asset:[a-f0-9]{32}$/)), value)
                    .success,
              ),
            ),
          ),
        }),
      ),
    ]),
  ),
  timeoutInSeconds: v.optional(v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(1800))),
  transitionType: v.picklist(['docker', 'manual']),
})

export type PostTransitions = v.InferOutput<typeof PostTransitionsSchema>

export const PostUsersSchema = v.strictObject({
  appClientId: v.optional(v.pipe(v.string(), v.regex(/^las:app-client:[a-z0-9-_]+$/))),
  avatar: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(131072)))),
  email: v.pipe(
    v.string(),
    v.regex(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
  ),
  metadata: v.optional(v.object({})),
  name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
})

export type PostUsers = v.InferOutput<typeof PostUsersSchema>

export const PostWorkflowExecutionsSchema = v.strictObject({ input: v.object({}) })

export type PostWorkflowExecutions = v.InferOutput<typeof PostWorkflowExecutionsSchema>

export const PostWorkflowsSchema = v.strictObject({
  completedConfig: v.optional(
    v.strictObject({
      environment: v.optional(v.record(v.string(), v.string())),
      environmentSecrets: v.optional(
        v.array(v.pipe(v.string(), v.regex(/^las:secret:[a-f0-9]{32}$/))),
      ),
      imageUrl: v.string(),
      secretId: v.optional(v.pipe(v.string(), v.regex(/^las:secret:[a-f0-9]{32}$/))),
    }),
  ),
  description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
  errorConfig: v.optional(
    v.partial(
      v.strictObject({
        email: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
        ),
        manualRetry: v.boolean(),
      }),
    ),
  ),
  name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
  specification: v.strictObject({
    definition: v.object({}),
    language: v.optional(v.literal('ASL')),
    version: v.optional(v.literal('1.0.0')),
  }),
})

export type PostWorkflows = v.InferOutput<typeof PostWorkflowsSchema>

export const PredictionSchema = v.strictObject({
  createdBy: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
  createdTime: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ),
    ),
  ),
  documentId: v.pipe(v.string(), v.regex(/^las:document:[a-f0-9]{32}$/)),
  inferenceTime: v.pipe(v.number(), v.minValue(0)),
  modelId: v.pipe(v.string(), v.regex(/^(|las:organization:[a-z0-9-_]+\/)las:model:[a-z0-9-_]+$/)),
  predictionId: v.pipe(v.string(), v.regex(/^las:prediction:[a-f0-9]{32}$/)),
  predictions: v.array(
    v.union([
      v.strictObject({
        confidence: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
        label: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z-_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(36),
        ),
        location: v.optional(
          v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.length(4)),
        ),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        value: v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512))),
      }),
      v.strictObject({
        label: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z-_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(36),
        ),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        value: v.array(
          v.array(
            v.strictObject({
              confidence: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
              label: v.pipe(
                v.string(),
                v.regex(/^[0-9A-Za-z-_]+$/),
                v.minCodePoints(1),
                v.maxCodePoints(36),
              ),
              location: v.optional(
                v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.length(4)),
              ),
              page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
              value: v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512))),
            }),
          ),
        ),
      }),
    ]),
  ),
  trainingId: v.optional(
    v.nullable(v.pipe(v.string(), v.regex(/^las:model-training:[a-f0-9]{32}$/))),
  ),
})

export type Prediction = v.InferOutput<typeof PredictionSchema>

export const PredictionsSchema = v.strictObject({
  nextToken: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  order: v.optional(v.picklist(['ascending', 'descending'])),
  predictions: v.array(
    v.strictObject({
      createdBy: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      createdTime: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
            ),
          ),
        ),
      ),
      documentId: v.pipe(v.string(), v.regex(/^las:document:[a-f0-9]{32}$/)),
      inferenceTime: v.pipe(v.number(), v.minValue(0)),
      modelId: v.pipe(
        v.string(),
        v.regex(/^(|las:organization:[a-z0-9-_]+\/)las:model:[a-z0-9-_]+$/),
      ),
      predictionId: v.pipe(v.string(), v.regex(/^las:prediction:[a-f0-9]{32}$/)),
      predictions: v.array(
        v.union([
          v.strictObject({
            confidence: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
            label: v.pipe(
              v.string(),
              v.regex(/^[0-9A-Za-z-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(36),
            ),
            location: v.optional(
              v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.length(4)),
            ),
            page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
            value: v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512))),
          }),
          v.strictObject({
            label: v.pipe(
              v.string(),
              v.regex(/^[0-9A-Za-z-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(36),
            ),
            page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
            value: v.array(
              v.array(
                v.strictObject({
                  confidence: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                  label: v.pipe(
                    v.string(),
                    v.regex(/^[0-9A-Za-z-_]+$/),
                    v.minCodePoints(1),
                    v.maxCodePoints(36),
                  ),
                  location: v.optional(
                    v.pipe(v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), v.length(4)),
                  ),
                  page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  value: v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512))),
                }),
              ),
            ),
          }),
        ]),
      ),
      trainingId: v.optional(
        v.nullable(v.pipe(v.string(), v.regex(/^las:model-training:[a-f0-9]{32}$/))),
      ),
    }),
  ),
  sortBy: v.optional(v.literal('createdTime')),
})

export type Predictions = v.InferOutput<typeof PredictionsSchema>

export const ProfileSchema = v.strictObject({
  createdTime: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ),
    ),
  ),
  email: v.optional(
    v.pipe(v.string(), v.regex(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/)),
  ),
  familyName: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
  givenName: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
  locale: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
  metadata: v.optional(v.nullable(v.object({}))),
  name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
  picture: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
  profileId: v.pipe(v.string(), v.regex(/^las:profile:[a-f0-9]{32}$/)),
  updatedTime: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ),
    ),
  ),
})

export type Profile = v.InferOutput<typeof ProfileSchema>

export const SecretSchema = v.strictObject({
  createdBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  createdTime: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
      ),
    ),
  ),
  description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  secretId: v.pipe(v.string(), v.regex(/^las:secret:[a-f0-9]{32}$/)),
  updatedBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  updatedTime: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
      ),
    ),
  ),
})

export type Secret = v.InferOutput<typeof SecretSchema>

export const SecretsSchema = v.strictObject({
  nextToken: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  secrets: v.array(
    v.strictObject({
      createdBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      createdTime: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ),
      ),
      description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      secretId: v.pipe(v.string(), v.regex(/^las:secret:[a-f0-9]{32}$/)),
      updatedBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      updatedTime: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ),
      ),
    }),
  ),
})

export type Secrets = v.InferOutput<typeof SecretsSchema>

export const SignUpSchema = v.strictObject({
  clientId: v.string(),
  username: v.pipe(
    v.string(),
    v.regex(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
  ),
})

export type SignUp = v.InferOutput<typeof SignUpSchema>

export const TrainingSchema = v.strictObject({
  createdBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  createdTime: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
      ),
    ),
  ),
  dataBundleIds: v.array(v.pipe(v.string(), v.regex(/^las:model-data-bundle:[a-f0-9]{32}$/))),
  dataScientistAssistance: v.optional(v.boolean()),
  deploymentEnvironmentId: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(|las:organization:[a-z0-9-_]+\/)las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/,
        ),
      ),
    ),
  ),
  description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  evaluation: v.object({}),
  gpuHours: v.nullable(v.pipe(v.number(), v.minValue(0))),
  instanceType: v.picklist(['small-gpu', 'medium-gpu', 'large-gpu']),
  metadata: v.nullable(v.object({})),
  modelId: v.pipe(v.string(), v.regex(/^las:model:[a-z0-9-_]+$/)),
  name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  status: v.picklist([
    'waiting-for-approval',
    'pending',
    'running',
    'succeeded',
    'failed',
    'cancelled',
  ]),
  trainingId: v.pipe(v.string(), v.regex(/^las:model-training:[a-f0-9]{32}$/)),
  updatedBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  updatedTime: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
      ),
    ),
  ),
  warmStartConfig: v.optional(
    v.union([
      v.strictObject({
        trainingId: v.pipe(v.string(), v.regex(/^las:model-training:[a-f0-9]{32}$/)),
      }),
      v.partial(v.strictObject({})),
    ]),
  ),
})

export type Training = v.InferOutput<typeof TrainingSchema>

export const TrainingsSchema = v.strictObject({
  nextToken: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  status: v.optional(
    v.array(
      v.picklist([
        'waiting-for-approval',
        'pending',
        'running',
        'succeeded',
        'failed',
        'cancelled',
      ]),
    ),
  ),
  trainings: v.array(
    v.strictObject({
      createdBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      createdTime: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ),
      ),
      dataBundleIds: v.array(v.pipe(v.string(), v.regex(/^las:model-data-bundle:[a-f0-9]{32}$/))),
      dataScientistAssistance: v.optional(v.boolean()),
      deploymentEnvironmentId: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(|las:organization:[a-z0-9-_]+\/)las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/,
            ),
          ),
        ),
      ),
      description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      evaluation: v.object({}),
      gpuHours: v.nullable(v.pipe(v.number(), v.minValue(0))),
      instanceType: v.picklist(['small-gpu', 'medium-gpu', 'large-gpu']),
      metadata: v.nullable(v.object({})),
      modelId: v.pipe(v.string(), v.regex(/^las:model:[a-z0-9-_]+$/)),
      name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      status: v.picklist([
        'waiting-for-approval',
        'pending',
        'running',
        'succeeded',
        'failed',
        'cancelled',
      ]),
      trainingId: v.pipe(v.string(), v.regex(/^las:model-training:[a-f0-9]{32}$/)),
      updatedBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      updatedTime: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ),
      ),
      warmStartConfig: v.optional(
        v.union([
          v.strictObject({
            trainingId: v.pipe(v.string(), v.regex(/^las:model-training:[a-f0-9]{32}$/)),
          }),
          v.partial(v.strictObject({})),
        ]),
      ),
    }),
  ),
})

export type Trainings = v.InferOutput<typeof TrainingsSchema>

export const TransitionSchema = v.strictObject({
  assets: v.optional(
    v.pipe(
      v.partial(
        v.looseObject({
          jsRemoteComponent: v.pipe(v.string(), v.regex(/^las:asset:[a-f0-9]{32}$/)),
        }),
      ),
      v.check((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['jsRemoteComponent'].includes(key) ||
            v.safeParse(v.pipe(v.string(), v.regex(/^las:asset:[a-f0-9]{32}$/)), value).success,
        ),
      ),
    ),
  ),
  createdBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  createdTime: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
      ),
    ),
  ),
  description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  inputJsonSchema: v.optional(v.object({})),
  name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  outputJsonSchema: v.optional(v.object({})),
  parameters: v.object({}),
  timeoutInSeconds: v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(1800)),
  transitionId: v.union([
    v.pipe(v.string(), v.regex(/^las:transition:[a-f0-9]{32}$/)),
    v.pipe(v.string(), v.regex(/^las:transition:commons-[0-9A-Za-z-]+$/)),
  ]),
  transitionType: v.picklist(['docker', 'manual']),
  updatedBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  updatedTime: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
      ),
    ),
  ),
})

export type Transition = v.InferOutput<typeof TransitionSchema>

export const TransitionExecutionSchema = v.strictObject({
  completedBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  endTime: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ),
    ),
  ),
  executionId: v.pipe(v.string(), v.regex(/^las:transition-execution:[a-f0-9]{32}$/)),
  input: v.nullable(v.object({})),
  logId: v.optional(v.nullable(v.pipe(v.string(), v.regex(/^las:log:[a-f0-9]{32}$/)))),
  startTime: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ),
    ),
  ),
  status: v.picklist(['running', 'succeeded', 'failed', 'rejected', 'retry']),
  transitionId: v.union([
    v.pipe(v.string(), v.regex(/^las:transition:[a-f0-9]{32}$/)),
    v.pipe(v.string(), v.regex(/^las:transition:commons-[0-9A-Za-z-]+$/)),
  ]),
})

export type TransitionExecution = v.InferOutput<typeof TransitionExecutionSchema>

export const TransitionExecutionsSchema = v.strictObject({
  executions: v.array(
    v.strictObject({
      completedBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      endTime: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
            ),
          ),
        ),
      ),
      executionId: v.pipe(v.string(), v.regex(/^las:transition-execution:[a-f0-9]{32}$/)),
      input: v.nullable(v.object({})),
      logId: v.optional(v.nullable(v.pipe(v.string(), v.regex(/^las:log:[a-f0-9]{32}$/)))),
      startTime: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
            ),
          ),
        ),
      ),
      status: v.picklist(['running', 'succeeded', 'failed', 'rejected', 'retry']),
      transitionId: v.union([
        v.pipe(v.string(), v.regex(/^las:transition:[a-f0-9]{32}$/)),
        v.pipe(v.string(), v.regex(/^las:transition:commons-[0-9A-Za-z-]+$/)),
      ]),
    }),
  ),
  nextToken: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  status: v.optional(v.array(v.picklist(['running', 'succeeded', 'failed', 'rejected', 'retry']))),
  transitionId: v.union([
    v.pipe(v.string(), v.regex(/^las:transition:[a-f0-9]{32}$/)),
    v.pipe(v.string(), v.regex(/^las:transition:commons-[0-9A-Za-z-]+$/)),
  ]),
})

export type TransitionExecutions = v.InferOutput<typeof TransitionExecutionsSchema>

export const TransitionsSchema = v.strictObject({
  nextToken: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  transitionType: v.optional(v.array(v.picklist(['docker', 'manual']))),
  transitions: v.array(
    v.strictObject({
      assets: v.optional(
        v.pipe(
          v.partial(
            v.looseObject({
              jsRemoteComponent: v.pipe(v.string(), v.regex(/^las:asset:[a-f0-9]{32}$/)),
            }),
          ),
          v.check((input) =>
            Object.entries(input).every(
              ([key, value]) =>
                ['jsRemoteComponent'].includes(key) ||
                v.safeParse(v.pipe(v.string(), v.regex(/^las:asset:[a-f0-9]{32}$/)), value).success,
            ),
          ),
        ),
      ),
      createdBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      createdTime: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ),
      ),
      description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      inputJsonSchema: v.optional(v.object({})),
      name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      outputJsonSchema: v.optional(v.object({})),
      parameters: v.object({}),
      timeoutInSeconds: v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(1800)),
      transitionId: v.union([
        v.pipe(v.string(), v.regex(/^las:transition:[a-f0-9]{32}$/)),
        v.pipe(v.string(), v.regex(/^las:transition:commons-[0-9A-Za-z-]+$/)),
      ]),
      transitionType: v.picklist(['docker', 'manual']),
      updatedBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      updatedTime: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ),
      ),
    }),
  ),
})

export type Transitions = v.InferOutput<typeof TransitionsSchema>

export const UserSchema = v.strictObject({
  avatar: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(131072)))),
  createdBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  createdTime: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
      ),
    ),
  ),
  email: v.pipe(
    v.string(),
    v.regex(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
  ),
  metadata: v.optional(v.nullable(v.object({}))),
  name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
  profileId: v.optional(v.nullable(v.pipe(v.string(), v.regex(/^las:profile:[a-f0-9]{32}$/)))),
  updatedBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  updatedTime: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
      ),
    ),
  ),
  userId: v.pipe(v.string(), v.regex(/^las:user:[a-f0-9]{32}$/)),
})

export type User = v.InferOutput<typeof UserSchema>

export const UsersSchema = v.strictObject({
  nextToken: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  users: v.array(
    v.strictObject({
      avatar: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(131072)))),
      createdBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      createdTime: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ),
      ),
      email: v.pipe(
        v.string(),
        v.regex(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
      ),
      metadata: v.optional(v.nullable(v.object({}))),
      name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      profileId: v.optional(v.nullable(v.pipe(v.string(), v.regex(/^las:profile:[a-f0-9]{32}$/)))),
      updatedBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      updatedTime: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ),
      ),
      userId: v.pipe(v.string(), v.regex(/^las:user:[a-f0-9]{32}$/)),
    }),
  ),
})

export type Users = v.InferOutput<typeof UsersSchema>

export const WorkflowSchema = v.strictObject({
  completedConfig: v.nullable(
    v.strictObject({
      environment: v.optional(v.record(v.string(), v.string())),
      environmentSecrets: v.optional(
        v.array(v.pipe(v.string(), v.regex(/^las:secret:[a-f0-9]{32}$/))),
      ),
      imageUrl: v.string(),
      secretId: v.optional(v.pipe(v.string(), v.regex(/^las:secret:[a-f0-9]{32}$/))),
    }),
  ),
  createdBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  createdTime: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
      ),
    ),
  ),
  description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  errorConfig: v.nullable(
    v.partial(
      v.strictObject({
        email: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
        ),
        manualRetry: v.boolean(),
      }),
    ),
  ),
  name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  numberOfRunningExecutions: v.pipe(v.number(), v.integer()),
  updatedBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  updatedTime: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
      ),
    ),
  ),
  workflowId: v.pipe(v.string(), v.regex(/^las:workflow:[a-f0-9]{32}$/)),
})

export type Workflow = v.InferOutput<typeof WorkflowSchema>

export const WorkflowExecutionSchema = v.strictObject({
  completedBy: v.optional(
    v.array(
      v.union([
        v.pipe(v.string(), v.regex(/^las:user:[a-f0-9]{32}$/)),
        v.pipe(v.string(), v.regex(/^las:app-client:[a-z0-9-_]+$/)),
      ]),
    ),
  ),
  completedTaskLogId: v.optional(v.nullable(v.pipe(v.string(), v.regex(/^las:log:[a-f0-9]{32}$/)))),
  endTime: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
      ),
    ),
  ),
  events: v.optional(v.array(v.object({}))),
  executionId: v.pipe(v.string(), v.regex(/^las:workflow-execution:[a-f0-9]{32}$/)),
  input: v.nullable(v.object({})),
  logId: v.optional(v.nullable(v.pipe(v.string(), v.regex(/^las:log:[a-f0-9]{32}$/)))),
  output: v.nullable(v.object({})),
  startTime: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
      ),
    ),
  ),
  status: v.picklist(['running', 'succeeded', 'failed', 'rejected', 'retry', 'error']),
  transitionExecutions: v.nullable(v.object({})),
  workflowId: v.pipe(v.string(), v.regex(/^las:workflow:[a-f0-9]{32}$/)),
})

export type WorkflowExecution = v.InferOutput<typeof WorkflowExecutionSchema>

export const WorkflowExecutionsSchema = v.strictObject({
  executions: v.array(
    v.strictObject({
      completedBy: v.optional(
        v.array(
          v.union([
            v.pipe(v.string(), v.regex(/^las:user:[a-f0-9]{32}$/)),
            v.pipe(v.string(), v.regex(/^las:app-client:[a-z0-9-_]+$/)),
          ]),
        ),
      ),
      completedTaskLogId: v.optional(
        v.nullable(v.pipe(v.string(), v.regex(/^las:log:[a-f0-9]{32}$/))),
      ),
      endTime: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ),
      ),
      events: v.optional(v.array(v.object({}))),
      executionId: v.pipe(v.string(), v.regex(/^las:workflow-execution:[a-f0-9]{32}$/)),
      input: v.nullable(v.object({})),
      logId: v.optional(v.nullable(v.pipe(v.string(), v.regex(/^las:log:[a-f0-9]{32}$/)))),
      output: v.nullable(v.object({})),
      startTime: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ),
      ),
      status: v.picklist(['running', 'succeeded', 'failed', 'rejected', 'retry', 'error']),
      transitionExecutions: v.nullable(v.object({})),
      workflowId: v.pipe(v.string(), v.regex(/^las:workflow:[a-f0-9]{32}$/)),
    }),
  ),
  nextToken: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  order: v.optional(v.picklist(['ascending', 'descending'])),
  sortBy: v.optional(v.picklist(['startTime', 'endTime'])),
  status: v.optional(
    v.array(v.picklist(['running', 'succeeded', 'failed', 'rejected', 'retry', 'error'])),
  ),
  workflowId: v.pipe(v.string(), v.regex(/^las:workflow:[a-f0-9]{32}$/)),
})

export type WorkflowExecutions = v.InferOutput<typeof WorkflowExecutionsSchema>

export const WorkflowsSchema = v.strictObject({
  nextToken: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
  workflows: v.array(
    v.strictObject({
      completedConfig: v.nullable(
        v.strictObject({
          environment: v.optional(v.record(v.string(), v.string())),
          environmentSecrets: v.optional(
            v.array(v.pipe(v.string(), v.regex(/^las:secret:[a-f0-9]{32}$/))),
          ),
          imageUrl: v.string(),
          secretId: v.optional(v.pipe(v.string(), v.regex(/^las:secret:[a-f0-9]{32}$/))),
        }),
      ),
      createdBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      createdTime: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ),
      ),
      description: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      errorConfig: v.nullable(
        v.partial(
          v.strictObject({
            email: v.pipe(
              v.string(),
              v.regex(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
            ),
            manualRetry: v.boolean(),
          }),
        ),
      ),
      name: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      numberOfRunningExecutions: v.pipe(v.number(), v.integer()),
      updatedBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
      updatedTime: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ),
      ),
      workflowId: v.pipe(v.string(), v.regex(/^las:workflow:[a-f0-9]{32}$/)),
    }),
  ),
})

export type Workflows = v.InferOutput<typeof WorkflowsSchema>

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
  query: v.partial(v.object({ nextToken: v.string(), maxResults: v.string() })),
  response: AppClientsSchema,
})

export const postAppClientsHandler = defineHandler({
  header: v.object({ 'content-type': v.string() }),
  json: PostAppClientsSchema,
  response: AppClientSchema,
})

export const optionsAppClientsHandler = defineHandler({ json: EmptySchema, response: EmptySchema })

export const deleteAppClientsAppClientIdHandler = defineHandler({
  param: v.object({ appClientId: v.string() }),
  response: AppClientSchema,
})

export const optionsAppClientsAppClientIdHandler = defineHandler({
  param: v.object({ appClientId: v.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const patchAppClientsAppClientIdHandler = defineHandler({
  param: v.object({ appClientId: v.string() }),
  header: v.object({ 'content-type': v.string() }),
  json: PatchAppClientIdSchema,
  response: AppClientSchema,
})

export const getAssetsHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string(), maxResults: v.string() })),
  response: AssetsSchema,
})

export const postAssetsHandler = defineHandler({
  header: v.object({ 'content-type': v.string() }),
  json: PostAssetsSchema,
  response: AssetSchema,
})

export const optionsAssetsHandler = defineHandler({ json: EmptySchema, response: EmptySchema })

export const getAssetsAssetIdHandler = defineHandler({
  param: v.object({ assetId: v.string() }),
  response: AssetSchema,
})

export const deleteAssetsAssetIdHandler = defineHandler({
  param: v.object({ assetId: v.string() }),
  response: AssetSchema,
})

export const optionsAssetsAssetIdHandler = defineHandler({
  param: v.object({ assetId: v.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const patchAssetsAssetIdHandler = defineHandler({
  param: v.object({ assetId: v.string() }),
  header: v.object({ 'content-type': v.string() }),
  json: PatchAssetIdSchema,
  response: AssetSchema,
})

export const getDatasetsHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string(), maxResults: v.string() })),
  response: DatasetsSchema,
})

export const postDatasetsHandler = defineHandler({
  header: v.object({ 'content-type': v.string() }),
  json: PostDatasetsSchema,
  response: DatasetSchema,
})

export const optionsDatasetsHandler = defineHandler({ json: EmptySchema, response: EmptySchema })

export const getDatasetsDatasetIdHandler = defineHandler({
  param: v.object({ datasetId: v.string() }),
  response: DatasetSchema,
})

export const deleteDatasetsDatasetIdHandler = defineHandler({
  param: v.object({ datasetId: v.string() }),
  response: DatasetSchema,
})

export const optionsDatasetsDatasetIdHandler = defineHandler({
  param: v.object({ datasetId: v.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const patchDatasetsDatasetIdHandler = defineHandler({
  param: v.object({ datasetId: v.string() }),
  header: v.object({ 'content-type': v.string() }),
  json: PatchDatasetIdSchema,
  response: DatasetSchema,
})

export const getDeploymentEnvironmentsHandler = defineHandler({
  query: v.partial(v.object({ owner: v.string(), nextToken: v.string(), maxResults: v.string() })),
  response: DeploymentEnvironmentsSchema,
})

export const optionsDeploymentEnvironmentsHandler = defineHandler({
  json: EmptySchema,
  response: EmptySchema,
})

export const getDeploymentEnvironmentsDeploymentEnvironmentIdHandler = defineHandler({
  param: v.object({ deploymentEnvironmentId: v.string() }),
  response: DeploymentEnvironmentSchema,
})

export const optionsDeploymentEnvironmentsDeploymentEnvironmentIdHandler = defineHandler({
  param: v.object({ deploymentEnvironmentId: v.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const getDocumentsHandler = defineHandler({
  query: v.partial(
    v.object({
      datasetId: v.string(),
      nextToken: v.string(),
      order: v.string(),
      documentId: v.string(),
      consentId: v.string(),
      maxResults: v.string(),
      sortBy: v.string(),
    }),
  ),
  response: DocumentsSchema,
})

export const postDocumentsHandler = defineHandler({
  header: v.object({ 'content-type': v.string() }),
  json: PostDocumentsSchema,
  response: DocumentSchema,
})

export const deleteDocumentsHandler = defineHandler({
  query: v.partial(
    v.object({
      consentId: v.string(),
      datasetId: v.string(),
      nextToken: v.string(),
      maxResults: v.string(),
    }),
  ),
  response: DocumentsSchema,
})

export const optionsDocumentsHandler = defineHandler({ json: EmptySchema, response: EmptySchema })

export const getDocumentsDocumentIdHandler = defineHandler({
  param: v.object({ documentId: v.string() }),
  response: DocumentSchema,
})

export const deleteDocumentsDocumentIdHandler = defineHandler({
  param: v.object({ documentId: v.string() }),
  response: DocumentSchema,
})

export const optionsDocumentsDocumentIdHandler = defineHandler({
  param: v.object({ documentId: v.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const patchDocumentsDocumentIdHandler = defineHandler({
  param: v.object({ documentId: v.string() }),
  header: v.object({ 'content-type': v.string() }),
  json: PatchDocumentIdSchema,
  response: DocumentSchema,
})

export const getLogsHandler = defineHandler({
  query: v.partial(
    v.object({
      workflowId: v.string(),
      nextToken: v.string(),
      order: v.string(),
      transitionExecutionId: v.string(),
      transitionId: v.string(),
      maxResults: v.string(),
      workflowExecutionId: v.string(),
    }),
  ),
  response: LogsSchema,
})

export const optionsLogsHandler = defineHandler({ json: EmptySchema, response: EmptySchema })

export const getLogsLogIdHandler = defineHandler({
  param: v.object({ logId: v.string() }),
  response: LogSchema,
})

export const optionsLogsLogIdHandler = defineHandler({
  param: v.object({ logId: v.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const getModelsHandler = defineHandler({
  query: v.partial(v.object({ owner: v.string(), nextToken: v.string(), maxResults: v.string() })),
  response: ModelsSchema,
})

export const postModelsHandler = defineHandler({
  header: v.object({ 'content-type': v.string() }),
  json: PostModelsSchema,
  response: ModelSchema,
})

export const optionsModelsHandler = defineHandler({ json: EmptySchema, response: EmptySchema })

export const getModelsModelIdHandler = defineHandler({
  param: v.object({ modelId: v.string() }),
  response: ModelSchema,
})

export const deleteModelsModelIdHandler = defineHandler({
  param: v.object({ modelId: v.string() }),
  response: ModelSchema,
})

export const optionsModelsModelIdHandler = defineHandler({
  param: v.object({ modelId: v.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const patchModelsModelIdHandler = defineHandler({
  param: v.object({ modelId: v.string() }),
  header: v.object({ 'content-type': v.string() }),
  json: PatchModelIdSchema,
  response: ModelSchema,
})

export const getModelsModelIdDataBundlesHandler = defineHandler({
  param: v.object({ modelId: v.string() }),
  query: v.partial(v.object({ status: v.string(), nextToken: v.string(), maxResults: v.string() })),
  response: DataBundlesSchema,
})

export const postModelsModelIdDataBundlesHandler = defineHandler({
  param: v.object({ modelId: v.string() }),
  header: v.object({ 'content-type': v.string() }),
  json: PostDataBundlesSchema,
  response: DataBundleSchema,
})

export const optionsModelsModelIdDataBundlesHandler = defineHandler({
  param: v.object({ modelId: v.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const deleteModelsModelIdDataBundlesDataBundleIdHandler = defineHandler({
  param: v.object({ dataBundleId: v.string(), modelId: v.string() }),
  response: DataBundleSchema,
})

export const optionsModelsModelIdDataBundlesDataBundleIdHandler = defineHandler({
  param: v.object({ dataBundleId: v.string(), modelId: v.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const patchModelsModelIdDataBundlesDataBundleIdHandler = defineHandler({
  param: v.object({ dataBundleId: v.string(), modelId: v.string() }),
  header: v.object({ 'content-type': v.string() }),
  json: PatchDataBundleIdSchema,
  response: DataBundleSchema,
})

export const getModelsModelIdTrainingsHandler = defineHandler({
  param: v.object({ modelId: v.string() }),
  query: v.partial(v.object({ status: v.string(), nextToken: v.string(), maxResults: v.string() })),
  response: TrainingsSchema,
})

export const postModelsModelIdTrainingsHandler = defineHandler({
  param: v.object({ modelId: v.string() }),
  header: v.object({ 'content-type': v.string() }),
  json: PostTrainingsSchema,
  response: TrainingSchema,
})

export const optionsModelsModelIdTrainingsHandler = defineHandler({
  param: v.object({ modelId: v.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const optionsModelsModelIdTrainingsTrainingIdHandler = defineHandler({
  param: v.object({ modelId: v.string(), trainingId: v.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const patchModelsModelIdTrainingsTrainingIdHandler = defineHandler({
  param: v.object({ modelId: v.string(), trainingId: v.string() }),
  header: v.object({ 'content-type': v.string() }),
  json: PatchTrainingIdSchema,
  response: TrainingSchema,
})

export const getOrganizationsHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string(), maxResults: v.string() })),
  response: OrganizationsSchema,
})

export const postOrganizationsHandler = defineHandler({
  header: v.object({ 'content-type': v.string() }),
  json: PostOrganizationsSchema,
  response: OrganizationSchema,
})

export const optionsOrganizationsHandler = defineHandler({
  json: EmptySchema,
  response: EmptySchema,
})

export const getOrganizationsOrganizationIdHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  response: OrganizationSchema,
})

export const optionsOrganizationsOrganizationIdHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const patchOrganizationsOrganizationIdHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  header: v.object({ 'content-type': v.string() }),
  json: PatchOrganizationIdSchema,
  response: OrganizationSchema,
})

export const getPaymentMethodsHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string(), maxResults: v.string() })),
  response: PaymentMethodsSchema,
})

export const postPaymentMethodsHandler = defineHandler({
  header: v.object({ 'content-type': v.string() }),
  json: PostPaymentMethodsSchema,
  response: PaymentMethodSchema,
})

export const optionsPaymentMethodsHandler = defineHandler({
  json: EmptySchema,
  response: EmptySchema,
})

export const getPaymentMethodsPaymentMethodIdHandler = defineHandler({
  param: v.object({ paymentMethodId: v.string() }),
  response: PaymentMethodSchema,
})

export const deletePaymentMethodsPaymentMethodIdHandler = defineHandler({
  param: v.object({ paymentMethodId: v.string() }),
  response: PaymentMethodSchema,
})

export const optionsPaymentMethodsPaymentMethodIdHandler = defineHandler({
  param: v.object({ paymentMethodId: v.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const patchPaymentMethodsPaymentMethodIdHandler = defineHandler({
  param: v.object({ paymentMethodId: v.string() }),
  header: v.object({ 'content-type': v.string() }),
  json: PatchPaymentMethodIdSchema,
  response: PaymentMethodSchema,
})

export const getPlansHandler = defineHandler({
  query: v.partial(v.object({ owner: v.string(), nextToken: v.string(), maxResults: v.string() })),
  response: PlansSchema,
})

export const optionsPlansHandler = defineHandler({ json: EmptySchema, response: EmptySchema })

export const getPlansPlanIdHandler = defineHandler({
  param: v.object({ planId: v.string() }),
  response: PlanSchema,
})

export const optionsPlansPlanIdHandler = defineHandler({
  param: v.object({ planId: v.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const getPredictionsHandler = defineHandler({
  query: v.partial(
    v.object({
      nextToken: v.string(),
      maxResults: v.string(),
      sortBy: v.string(),
      order: v.string(),
    }),
  ),
  response: PredictionsSchema,
})

export const postPredictionsHandler = defineHandler({
  header: v.object({ 'content-type': v.string() }),
  json: PostPredictionsSchema,
  response: PredictionSchema,
})

export const optionsPredictionsHandler = defineHandler({ json: EmptySchema, response: EmptySchema })

export const getProfilesProfileIdHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  response: ProfileSchema,
})

export const optionsProfilesProfileIdHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const patchProfilesProfileIdHandler = defineHandler({
  param: v.object({ profileId: v.string() }),
  response: ProfileSchema,
})

export const getSecretsHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string(), maxResults: v.string() })),
  response: SecretsSchema,
})

export const postSecretsHandler = defineHandler({
  header: v.object({ 'content-type': v.string() }),
  json: PostSecretsSchema,
  response: SecretSchema,
})

export const optionsSecretsHandler = defineHandler({ json: EmptySchema, response: EmptySchema })

export const deleteSecretsSecretIdHandler = defineHandler({
  param: v.object({ secretId: v.string() }),
  response: SecretSchema,
})

export const optionsSecretsSecretIdHandler = defineHandler({
  param: v.object({ secretId: v.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const patchSecretsSecretIdHandler = defineHandler({
  param: v.object({ secretId: v.string() }),
  header: v.object({ 'content-type': v.string() }),
  json: PatchSecretIdSchema,
  response: SecretSchema,
})

export const postSignupHandler = defineHandler({
  header: v.object({ 'content-type': v.string() }),
  json: PostSignUpSchema,
  response: SignUpSchema,
})

export const optionsSignupHandler = defineHandler({ json: EmptySchema, response: EmptySchema })

export const getTransitionsHandler = defineHandler({
  query: v.partial(
    v.object({ transitionType: v.string(), nextToken: v.string(), maxResults: v.string() }),
  ),
  response: TransitionsSchema,
})

export const postTransitionsHandler = defineHandler({
  header: v.object({ 'content-type': v.string() }),
  json: PostTransitionsSchema,
  response: TransitionSchema,
})

export const optionsTransitionsHandler = defineHandler({ json: EmptySchema, response: EmptySchema })

export const getTransitionsTransitionIdHandler = defineHandler({
  param: v.object({ transitionId: v.string() }),
  response: TransitionSchema,
})

export const deleteTransitionsTransitionIdHandler = defineHandler({
  param: v.object({ transitionId: v.string() }),
  response: TransitionSchema,
})

export const optionsTransitionsTransitionIdHandler = defineHandler({
  param: v.object({ transitionId: v.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const patchTransitionsTransitionIdHandler = defineHandler({
  param: v.object({ transitionId: v.string() }),
  header: v.object({ 'content-type': v.string() }),
  json: PatchTransitionIdSchema,
  response: TransitionSchema,
})

export const getTransitionsTransitionIdExecutionsHandler = defineHandler({
  param: v.object({ transitionId: v.string() }),
  query: v.partial(
    v.object({
      nextToken: v.string(),
      order: v.string(),
      executionId: v.string(),
      status: v.string(),
      maxResults: v.string(),
      sortBy: v.string(),
    }),
  ),
  response: TransitionExecutionsSchema,
})

export const postTransitionsTransitionIdExecutionsHandler = defineHandler({
  param: v.object({ transitionId: v.string() }),
  header: v.object({ 'content-type': v.string() }),
  json: PostTransitionExecutionSchema,
  response: TransitionExecutionSchema,
})

export const optionsTransitionsTransitionIdExecutionsHandler = defineHandler({
  param: v.object({ transitionId: v.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const getTransitionsTransitionIdExecutionsExecutionIdHandler = defineHandler({
  param: v.object({ transitionId: v.string(), executionId: v.string() }),
  response: TransitionExecutionSchema,
})

export const optionsTransitionsTransitionIdExecutionsExecutionIdHandler = defineHandler({
  param: v.object({ transitionId: v.string(), executionId: v.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const patchTransitionsTransitionIdExecutionsExecutionIdHandler = defineHandler({
  param: v.object({ transitionId: v.string(), executionId: v.string() }),
  header: v.object({ 'content-type': v.string() }),
  json: PatchTransistionExecutionIdSchema,
  response: TransitionExecutionSchema,
})

export const postTransitionsTransitionIdExecutionsExecutionIdHeartbeatsHandler = defineHandler({
  param: v.object({ transitionId: v.string(), executionId: v.string() }),
  header: v.object({ 'content-type': v.string() }),
  json: PostHeartbeatsSchema,
  response: EmptySchema,
})

export const optionsTransitionsTransitionIdExecutionsExecutionIdHeartbeatsHandler = defineHandler({
  param: v.object({ transitionId: v.string(), executionId: v.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const getUsersHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string(), maxResults: v.string() })),
  response: UsersSchema,
})

export const postUsersHandler = defineHandler({
  header: v.object({ 'content-type': v.string() }),
  json: PostUsersSchema,
  response: UserSchema,
})

export const optionsUsersHandler = defineHandler({ json: EmptySchema, response: EmptySchema })

export const getUsersUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  response: UserSchema,
})

export const deleteUsersUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  response: UserSchema,
})

export const optionsUsersUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const patchUsersUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  header: v.object({ 'content-type': v.string() }),
  json: PatchUserIdSchema,
  response: UserSchema,
})

export const getWorkflowsHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string(), maxResults: v.string() })),
  response: WorkflowsSchema,
})

export const postWorkflowsHandler = defineHandler({
  header: v.object({ 'content-type': v.string() }),
  json: PostWorkflowsSchema,
  response: WorkflowSchema,
})

export const optionsWorkflowsHandler = defineHandler({ json: EmptySchema, response: EmptySchema })

export const getWorkflowsWorkflowIdHandler = defineHandler({
  param: v.object({ workflowId: v.string() }),
  response: WorkflowSchema,
})

export const deleteWorkflowsWorkflowIdHandler = defineHandler({
  param: v.object({ workflowId: v.string() }),
  response: WorkflowSchema,
})

export const optionsWorkflowsWorkflowIdHandler = defineHandler({
  param: v.object({ workflowId: v.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const patchWorkflowsWorkflowIdHandler = defineHandler({
  param: v.object({ workflowId: v.string() }),
  header: v.object({ 'content-type': v.string() }),
  json: PatchWorkflowIdSchema,
  response: WorkflowSchema,
})

export const getWorkflowsWorkflowIdExecutionsHandler = defineHandler({
  param: v.object({ workflowId: v.string() }),
  query: v.partial(
    v.object({
      fromStartTime: v.string(),
      toStartTime: v.string(),
      nextToken: v.string(),
      order: v.string(),
      status: v.string(),
      maxResults: v.string(),
      sortBy: v.string(),
    }),
  ),
  response: WorkflowExecutionsSchema,
})

export const postWorkflowsWorkflowIdExecutionsHandler = defineHandler({
  param: v.object({ workflowId: v.string() }),
  header: v.object({ 'content-type': v.string() }),
  json: PostWorkflowExecutionsSchema,
  response: WorkflowExecutionSchema,
})

export const optionsWorkflowsWorkflowIdExecutionsHandler = defineHandler({
  param: v.object({ workflowId: v.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const getWorkflowsWorkflowIdExecutionsExecutionIdHandler = defineHandler({
  param: v.object({ executionId: v.string(), workflowId: v.string() }),
  response: WorkflowExecutionSchema,
})

export const deleteWorkflowsWorkflowIdExecutionsExecutionIdHandler = defineHandler({
  param: v.object({ executionId: v.string(), workflowId: v.string() }),
  response: WorkflowExecutionSchema,
})

export const optionsWorkflowsWorkflowIdExecutionsExecutionIdHandler = defineHandler({
  param: v.object({ executionId: v.string(), workflowId: v.string() }),
  json: EmptySchema,
  response: EmptySchema,
})

export const patchWorkflowsWorkflowIdExecutionsExecutionIdHandler = defineHandler({
  param: v.object({ executionId: v.string(), workflowId: v.string() }),
  header: v.object({ 'content-type': v.string() }),
  json: PatchWorkflowExecutionIdSchema,
  response: WorkflowExecutionSchema,
})
