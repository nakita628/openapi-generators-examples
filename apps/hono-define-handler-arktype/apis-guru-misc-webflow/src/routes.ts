import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AppClientSchema = type({
  appClientId: type('string').and(/^las:app-client:[a-z0-9-_]+$/),
  callbackUrls: type(type(type('string').and(/^http:\/\/localhost.*|^https:\/\/.*/)).array()).or(
    'null',
  ),
  clientId: 'string',
  'clientSecret?': 'string',
  createdBy: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  createdTime: type(
    type('string').and(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    ),
  ).or('null'),
  defaultLoginUrl: type(type('string').and(/^http:\/\/localhost.*|^https:\/\/.*/)).or('null'),
  description: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  hasSecret: 'boolean',
  loginUrls: type(type(type('string').and(/^http:\/\/localhost.*|^https:\/\/.*/)).array()).or(
    'null',
  ),
  logoutUrls: type(type(type('string').and(/^http:\/\/localhost.*|^https:\/\/.*/)).array()).or(
    'null',
  ),
  name: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  updatedBy: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  updatedTime: type(
    type('string').and(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    ),
  ).or('null'),
  '+': 'reject',
})

export type AppClient = typeof AppClientSchema.infer

export const AppClientsSchema = type({
  appClients: type(
    type({
      appClientId: type('string').and(/^las:app-client:[a-z0-9-_]+$/),
      callbackUrls: type(
        type(type('string').and(/^http:\/\/localhost.*|^https:\/\/.*/)).array(),
      ).or('null'),
      clientId: 'string',
      'clientSecret?': 'string',
      createdBy: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      createdTime: type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      defaultLoginUrl: type(type('string').and(/^http:\/\/localhost.*|^https:\/\/.*/)).or('null'),
      description: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      hasSecret: 'boolean',
      loginUrls: type(type(type('string').and(/^http:\/\/localhost.*|^https:\/\/.*/)).array()).or(
        'null',
      ),
      logoutUrls: type(type(type('string').and(/^http:\/\/localhost.*|^https:\/\/.*/)).array()).or(
        'null',
      ),
      name: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      updatedBy: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      updatedTime: type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      '+': 'reject',
    }),
  ).array(),
  nextToken: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  '+': 'reject',
})

export type AppClients = typeof AppClientsSchema.infer

export const AssetSchema = type({
  assetId: type('string').and(/^las:asset:[a-f0-9]{32}$/),
  'content?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  contentMD5: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  createdBy: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  createdTime: type(
    type('string').and(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    ),
  ).or('null'),
  description: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  name: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  updatedBy: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  updatedTime: type(
    type('string').and(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    ),
  ).or('null'),
  '+': 'reject',
})

export type Asset = typeof AssetSchema.infer

export const AssetsSchema = type({
  assets: type(
    type({
      assetId: type('string').and(/^las:asset:[a-f0-9]{32}$/),
      'content?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      contentMD5: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      createdBy: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      createdTime: type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      description: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      name: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      updatedBy: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      updatedTime: type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      '+': 'reject',
    }),
  ).array(),
  nextToken: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  '+': 'reject',
})

export type Assets = typeof AssetsSchema.infer

export const DataBundleSchema = type({
  createdBy: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  createdTime: type(
    type('string').and(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    ),
  ).or('null'),
  dataBundleId: type('string').and(/^las:model-data-bundle:[a-f0-9]{32}$/),
  datasets: type(
    type({
      containsPersonallyIdentifiableInformation: 'boolean',
      'createdBy?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'createdTime?': type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      datasetId: type('string').and(/^las:dataset:[a-f0-9]{32}$/),
      description: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'groundTruthSummary?': type({}),
      'metadata?': type(type({})).or('null'),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      numberOfDocuments: 'number.integer >= 0',
      retentionInDays: 'number.integer >= 0 & number.integer <= 1825',
      storageLocation: "'EU'",
      'updatedBy?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'updatedTime?': type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      version: 'number.integer >= 0',
      '+': 'reject',
    }),
  ).array(),
  description: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  modelId: type('string').and(/^las:model:[a-z0-9-_]+$/),
  name: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'retentionInDays?': 'number.integer >= 1',
  status: "'running' | 'succeeded' | 'failed'",
  summary: type(type({})).or('null'),
  updatedBy: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  updatedTime: type(
    type('string').and(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    ),
  ).or('null'),
  '+': 'reject',
})

export type DataBundle = typeof DataBundleSchema.infer

export const DataBundlesSchema = type({
  dataBundles: type(
    type({
      createdBy: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      createdTime: type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      dataBundleId: type('string').and(/^las:model-data-bundle:[a-f0-9]{32}$/),
      datasets: type(
        type({
          containsPersonallyIdentifiableInformation: 'boolean',
          'createdBy?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
            ),
          ).or('null'),
          'createdTime?': type(
            type('string').and(
              /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
            ),
          ).or('null'),
          datasetId: type('string').and(/^las:dataset:[a-f0-9]{32}$/),
          description: type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
            ),
          ).or('null'),
          'groundTruthSummary?': type({}),
          'metadata?': type(type({})).or('null'),
          'name?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
            ),
          ).or('null'),
          numberOfDocuments: 'number.integer >= 0',
          retentionInDays: 'number.integer >= 0 & number.integer <= 1825',
          storageLocation: "'EU'",
          'updatedBy?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
            ),
          ).or('null'),
          'updatedTime?': type(
            type('string').and(
              /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
            ),
          ).or('null'),
          version: 'number.integer >= 0',
          '+': 'reject',
        }),
      ).array(),
      description: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      modelId: type('string').and(/^las:model:[a-z0-9-_]+$/),
      name: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'retentionInDays?': 'number.integer >= 1',
      status: "'running' | 'succeeded' | 'failed'",
      summary: type(type({})).or('null'),
      updatedBy: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      updatedTime: type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      '+': 'reject',
    }),
  ).array(),
  nextToken: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'status?': type("'running' | 'succeeded' | 'failed'").array(),
  '+': 'reject',
})

export type DataBundles = typeof DataBundlesSchema.infer

export const DatasetSchema = type({
  containsPersonallyIdentifiableInformation: 'boolean',
  createdBy: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  createdTime: type(
    type('string').and(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    ),
  ).or('null'),
  datasetId: type('string').and(/^las:dataset:[a-f0-9]{32}$/),
  description: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  groundTruthSummary: type({}),
  metadata: type(type({})).or('null'),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  numberOfDocuments: 'number.integer >= 0',
  retentionInDays: 'number.integer >= 0 & number.integer <= 1825',
  storageLocation: "'EU'",
  updatedBy: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  updatedTime: type(
    type('string').and(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    ),
  ).or('null'),
  version: 'number.integer >= 0',
  '+': 'reject',
})

export type Dataset = typeof DatasetSchema.infer

export const DatasetsSchema = type({
  datasets: type(
    type({
      containsPersonallyIdentifiableInformation: 'boolean',
      createdBy: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      createdTime: type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      datasetId: type('string').and(/^las:dataset:[a-f0-9]{32}$/),
      description: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      groundTruthSummary: type({}),
      metadata: type(type({})).or('null'),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      numberOfDocuments: 'number.integer >= 0',
      retentionInDays: 'number.integer >= 0 & number.integer <= 1825',
      storageLocation: "'EU'",
      updatedBy: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      updatedTime: type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      version: 'number.integer >= 0',
      '+': 'reject',
    }),
  ).array(),
  nextToken: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  '+': 'reject',
})

export type Datasets = typeof DatasetsSchema.infer

export const DeploymentEnvironmentSchema = type({
  deploymentEnvironmentId: type('string').and(
    /^las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/,
  ),
  description: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  modelDeploymentUnits: 'number.integer >= 0',
  name: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  organizationId: type(type('string').and(/^las:organization:[a-z0-9-_]+$/)).or('null'),
  status: "'available' | 'unavailable'",
  '+': 'reject',
})

export type DeploymentEnvironment = typeof DeploymentEnvironmentSchema.infer

export const DeploymentEnvironmentsSchema = type({
  deploymentEnvironments: type(
    type({
      deploymentEnvironmentId: type('string').and(
        /^las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/,
      ),
      description: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      modelDeploymentUnits: 'number.integer >= 0',
      name: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      organizationId: type(type('string').and(/^las:organization:[a-z0-9-_]+$/)).or('null'),
      status: "'available' | 'unavailable'",
      '+': 'reject',
    }),
  ).array(),
  nextToken: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  '+': 'reject',
})

export type DeploymentEnvironments = typeof DeploymentEnvironmentsSchema.infer

export const GroundTruthListSchema = scope({
  GroundTruthListSchema: [
    [
      {
        label: type('string')
          .and(/^[0-9A-Za-z-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        value: type(
          type(
            type(
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
                  ),
              ).or('unknown | null'),
            ).or('boolean'),
          ).or('number'),
        ).or('GroundTruthListSchema'),
        '+': 'reject',
      },
      '[]',
    ],
    '|',
    [
      [
        {
          label: type('string')
            .and(/^[0-9A-Za-z-_]+$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
          value: type(
            type(
              type(
                type(
                  type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
                    ),
                ).or('unknown | null'),
              ).or('boolean'),
            ).or('number'),
          ).or('GroundTruthListSchema'),
          '+': 'reject',
        },
        '[]',
      ],
      '[]',
    ],
  ],
}).export().GroundTruthListSchema

export type GroundTruthList = typeof GroundTruthListSchema.infer

export const DocumentSchema = type({
  'consentId?': type('string').and(/^las:consent:[a-f0-9]{32}$/),
  'content?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  contentMD5: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  contentType: "'application/pdf' | 'image/jpeg' | 'image/png' | 'image/tiff'",
  createdBy: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  createdTime: type(
    type('string').and(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    ),
  ).or('null'),
  'datasetId?': type('string').and(/^las:dataset:[a-f0-9]{32}$/),
  description: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  documentId: type('string').and(/^las:document:[a-f0-9]{32}$/),
  'groundTruth?': type(
    type({
      label: type('string')
        .and(/^[0-9A-Za-z-_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      value: type(
        type(
          type(
            type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
                .narrow(
                  (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
                ),
            ).or('null'),
          ).or('boolean | null'),
        ).or('number | null'),
      ).or(type(GroundTruthListSchema).or('null')),
      '+': 'reject',
    }),
  ).array(),
  metadata: type(type({})).or('null'),
  name: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  retentionInDays: 'number.integer >= 1',
  updatedBy: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  updatedTime: type(
    type('string').and(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    ),
  ).or('null'),
  '+': 'reject',
})

export type Document = typeof DocumentSchema.infer

export const DocumentsSchema = type({
  'consentId?': type(type('string').and(/^las:consent:[a-f0-9]{32}$/)).array(),
  'datasetId?': type(type('string').and(/^las:dataset:[a-f0-9]{32}$/)).array(),
  documents: type(
    type({
      'consentId?': type('string').and(/^las:consent:[a-f0-9]{32}$/),
      'content?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      contentMD5: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      contentType: "'application/pdf' | 'image/jpeg' | 'image/png' | 'image/tiff'",
      createdBy: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      createdTime: type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      'datasetId?': type('string').and(/^las:dataset:[a-f0-9]{32}$/),
      description: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      documentId: type('string').and(/^las:document:[a-f0-9]{32}$/),
      'groundTruth?': type(
        type({
          label: type('string')
            .and(/^[0-9A-Za-z-_]+$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
          value: type(
            type(
              type(
                type(
                  type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
                    ),
                ).or('null'),
              ).or('boolean | null'),
            ).or('number | null'),
          ).or(type(GroundTruthListSchema).or('null')),
          '+': 'reject',
        }),
      ).array(),
      metadata: type(type({})).or('null'),
      name: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      retentionInDays: 'number.integer >= 1',
      updatedBy: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      updatedTime: type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      '+': 'reject',
    }),
  ).array(),
  nextToken: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'order?': "'ascending' | 'descending'",
  'sortBy?': "'createdTime'",
  '+': 'reject',
})

export type Documents = typeof DocumentsSchema.infer

export const EmptySchema = type({})

export type Empty = typeof EmptySchema.infer

export const ErrorSchema = type({ 'message?': 'string' })

export type Error = typeof ErrorSchema.infer

export const LogSchema = type({
  'events?': type(type({})).array(),
  logId: type('string').and(/^las:log:[a-f0-9]{32}$/),
  startTime: type(
    type('string').and(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    ),
  ).or('null'),
  transitionExecutionId: type(type('string').and(/^las:transition-execution:[a-f0-9]{32}$/)).or(
    'null',
  ),
  transitionId: type(
    type(type('string').and(/^las:transition:[a-f0-9]{32}$/)).or(
      type('string').and(/^las:transition:commons-[0-9A-Za-z-]+$/),
    ),
  ).or('null'),
  workflowExecutionId: type(type('string').and(/^las:workflow-execution:[a-f0-9]{32}$/)).or('null'),
  workflowId: type(type('string').and(/^las:workflow:[a-f0-9]{32}$/)).or('null'),
  '+': 'reject',
})

export type Log = typeof LogSchema.infer

export const LogsSchema = type({
  logs: type(
    type({
      'events?': type(type({})).array(),
      logId: type('string').and(/^las:log:[a-f0-9]{32}$/),
      startTime: type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      transitionExecutionId: type(type('string').and(/^las:transition-execution:[a-f0-9]{32}$/)).or(
        'null',
      ),
      transitionId: type(
        type(type('string').and(/^las:transition:[a-f0-9]{32}$/)).or(
          type('string').and(/^las:transition:commons-[0-9A-Za-z-]+$/),
        ),
      ).or('null'),
      workflowExecutionId: type(type('string').and(/^las:workflow-execution:[a-f0-9]{32}$/)).or(
        'null',
      ),
      workflowId: type(type('string').and(/^las:workflow:[a-f0-9]{32}$/)).or('null'),
      '+': 'reject',
    }),
  ).array(),
  nextToken: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'order?': "'ascending' | 'descending'",
  'transitionExecutionId?': type('string').and(/^las:transition-execution:[a-f0-9]{32}$/),
  'transitionId?': type(type('string').and(/^las:transition:[a-f0-9]{32}$/)).or(
    type('string').and(/^las:transition:commons-[0-9A-Za-z-]+$/),
  ),
  'workflowExecutionId?': type('string').and(/^las:workflow-execution:[a-f0-9]{32}$/),
  'workflowId?': type('string').and(/^las:workflow:[a-f0-9]{32}$/),
  '+': 'reject',
})

export type Logs = typeof LogsSchema.infer

export const ModelSchema = type({
  createdBy: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  createdTime: type(
    type('string').and(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    ),
  ).or('null'),
  description: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  fieldConfig: type(
    type({
      '[string]': type(
        type({
          'description?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
            ),
          ).or('null'),
          'enum?': type(
            type(
              type('string')
                .and(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
                ),
            ).array(),
          )
            .and(type('1 <= unknown[] <= 500'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          'maxLength?': 'number.integer >= 1 & number.integer <= 512',
          type: "'amount' | 'date' | 'digits' | 'enum' | 'numeric' | 'string'",
        }),
      ).or(
        type({
          fields: type({
            '[string]': type({
              'description?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                ),
              ).or('null'),
              'enum?': type(
                type(
                  type('string')
                    .and(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/)
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
                    ),
                ).array(),
              )
                .and(type('1 <= unknown[] <= 500'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              'maxLength?': 'number.integer >= 1 & number.integer <= 512',
              type: "'amount' | 'date' | 'digits' | 'enum' | 'numeric' | 'string'",
            }),
          }),
          type: "'lines'",
        }),
      ),
    }),
  ).or('null'),
  height: 'number.integer >= 97 & number.integer <= 1921',
  metadata: type(type({})).or('null'),
  modelId: type('string').and(/^las:model:[a-z0-9-_]+$/),
  name: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  numberOfDataBundles: 'number.integer >= 0',
  numberOfRunningTrainings: 'number.integer >= 0',
  organizationId: type('string').and(/^las:organization:[a-z0-9-_]+$/),
  'postprocessConfig?': type(type({ strategy: "'BEST_FIRST'", '+': 'reject' })).or(
    type({
      parameters: type({ 'collapse?': 'boolean', n: 'number.integer >= 1 & number.integer <= 3' }),
      strategy: "'BEST_N_PAGES'",
      '+': 'reject',
    }),
  ),
  preprocessConfig: type({
    autoRotate: 'boolean',
    imageQuality: "'LOW' | 'HIGH'",
    maxPages: 'number.integer >= 1 & number.integer <= 3',
    '+': 'reject',
  }),
  status: "'active' | 'inactive'",
  trainingId: type(type('string').and(/^las:model-training:[a-f0-9]{32}$/)).or('null'),
  updatedBy: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  updatedTime: type(
    type('string').and(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    ),
  ).or('null'),
  width: 'number.integer >= 97 & number.integer <= 1921',
  '+': 'reject',
})

export type Model = typeof ModelSchema.infer

export const ModelsSchema = type({
  models: type(
    type({
      createdBy: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      createdTime: type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      description: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      fieldConfig: type(
        type({
          '[string]': type(
            type({
              'description?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                ),
              ).or('null'),
              'enum?': type(
                type(
                  type('string')
                    .and(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/)
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
                    ),
                ).array(),
              )
                .and(type('1 <= unknown[] <= 500'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              'maxLength?': 'number.integer >= 1 & number.integer <= 512',
              type: "'amount' | 'date' | 'digits' | 'enum' | 'numeric' | 'string'",
            }),
          ).or(
            type({
              fields: type({
                '[string]': type({
                  'description?': type(
                    type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  ).or('null'),
                  'enum?': type(
                    type(
                      type('string')
                        .and(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/)
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
                        ),
                    ).array(),
                  )
                    .and(type('1 <= unknown[] <= 500'))
                    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                  'maxLength?': 'number.integer >= 1 & number.integer <= 512',
                  type: "'amount' | 'date' | 'digits' | 'enum' | 'numeric' | 'string'",
                }),
              }),
              type: "'lines'",
            }),
          ),
        }),
      ).or('null'),
      height: 'number.integer >= 97 & number.integer <= 1921',
      metadata: type(type({})).or('null'),
      modelId: type('string').and(/^las:model:[a-z0-9-_]+$/),
      name: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      numberOfDataBundles: 'number.integer >= 0',
      numberOfRunningTrainings: 'number.integer >= 0',
      organizationId: type('string').and(/^las:organization:[a-z0-9-_]+$/),
      'postprocessConfig?': type(type({ strategy: "'BEST_FIRST'", '+': 'reject' })).or(
        type({
          parameters: type({
            'collapse?': 'boolean',
            n: 'number.integer >= 1 & number.integer <= 3',
          }),
          strategy: "'BEST_N_PAGES'",
          '+': 'reject',
        }),
      ),
      preprocessConfig: type({
        autoRotate: 'boolean',
        imageQuality: "'LOW' | 'HIGH'",
        maxPages: 'number.integer >= 1 & number.integer <= 3',
        '+': 'reject',
      }),
      status: "'active' | 'inactive'",
      trainingId: type(type('string').and(/^las:model-training:[a-f0-9]{32}$/)).or('null'),
      updatedBy: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      updatedTime: type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      width: 'number.integer >= 97 & number.integer <= 1921',
      '+': 'reject',
    }),
  ).array(),
  nextToken: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  '+': 'reject',
})

export type Models = typeof ModelsSchema.infer

export const OrganizationSchema = type({
  'clientId?': type(type('string').and(/^[0-9a-z]+$/)).or('null'),
  'deploymentsAllowed?': type({}),
  'deploymentsCreated?': type({}),
  description: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  documentRetentionInDays: 'number.integer >= 1',
  monthlyNumberOfActiveModelsUsed: 'number.integer >= 0',
  monthlyNumberOfDataBundlesAllowed: 'number.integer >= 0',
  monthlyNumberOfDataBundlesCreated: 'number.integer >= 0',
  monthlyNumberOfDocumentsAllowed: 'number.integer >= 0',
  monthlyNumberOfDocumentsCreated: 'number.integer >= 0',
  monthlyNumberOfFieldPredictionsUsed: 'number.integer >= 0',
  monthlyNumberOfGpuHoursUsed: 'number >= 0',
  'monthlyNumberOfModelDeploymentUnitsUsed?': 'number.integer >= 0',
  monthlyNumberOfPredictionsAllowed: 'number.integer >= 0',
  monthlyNumberOfPredictionsCreated: 'number.integer >= 0',
  monthlyNumberOfTrainingsAllowed: 'number.integer >= 0',
  monthlyNumberOfTrainingsCreated: 'number.integer >= 0',
  monthlyNumberOfTransitionExecutionsAllowed: 'number.integer >= 0',
  monthlyNumberOfTransitionExecutionsCreated: 'number.integer >= 0',
  monthlyNumberOfWorkflowExecutionsAllowed: 'number.integer >= 0',
  monthlyNumberOfWorkflowExecutionsCreated: 'number.integer >= 0',
  monthlyUsageSummary: type({}),
  name: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  numberOfAppClientsAllowed: 'number.integer >= 0',
  numberOfAppClientsCreated: 'number.integer >= 0',
  numberOfAssetsAllowed: 'number.integer >= 0',
  numberOfAssetsCreated: 'number.integer >= 0',
  'numberOfDatasetsAllowed?': 'number.integer >= 0',
  'numberOfDatasetsCreated?': 'number.integer >= 0',
  numberOfModelsAllowed: 'number.integer >= 0',
  numberOfModelsCreated: 'number.integer >= 0',
  numberOfSecretsAllowed: 'number.integer >= 0',
  numberOfSecretsCreated: 'number.integer >= 0',
  numberOfTransitionsAllowed: 'number.integer >= 0',
  numberOfTransitionsCreated: 'number.integer >= 0',
  numberOfUsersAllowed: 'number.integer >= 0',
  numberOfUsersCreated: 'number.integer >= 0',
  numberOfWorkflowsAllowed: 'number.integer >= 0',
  numberOfWorkflowsCreated: 'number.integer >= 0',
  organizationId: type('string').and(/^las:organization:[a-z0-9-_]+$/),
  paymentMethodId: type(type('string').and(/^las:payment-method:[a-f0-9]{32}$/)).or('null'),
  planId: type(
    type('string').and(
      /^(|las:organization:[a-z0-9-_]+\/)las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/,
    ),
  ).or('null'),
  updatedBy: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  updatedTime: type(
    type('string').and(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    ),
  ).or('null'),
  '+': 'reject',
})

export type Organization = typeof OrganizationSchema.infer

export const OrganizationsSchema = type({
  nextToken: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  organizations: type(
    type({
      'clientId?': type(type('string').and(/^[0-9a-z]+$/)).or('null'),
      'deploymentsAllowed?': type({}),
      'deploymentsCreated?': type({}),
      description: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      documentRetentionInDays: 'number.integer >= 1',
      monthlyNumberOfActiveModelsUsed: 'number.integer >= 0',
      monthlyNumberOfDataBundlesAllowed: 'number.integer >= 0',
      monthlyNumberOfDataBundlesCreated: 'number.integer >= 0',
      monthlyNumberOfDocumentsAllowed: 'number.integer >= 0',
      monthlyNumberOfDocumentsCreated: 'number.integer >= 0',
      monthlyNumberOfFieldPredictionsUsed: 'number.integer >= 0',
      monthlyNumberOfGpuHoursUsed: 'number >= 0',
      'monthlyNumberOfModelDeploymentUnitsUsed?': 'number.integer >= 0',
      monthlyNumberOfPredictionsAllowed: 'number.integer >= 0',
      monthlyNumberOfPredictionsCreated: 'number.integer >= 0',
      monthlyNumberOfTrainingsAllowed: 'number.integer >= 0',
      monthlyNumberOfTrainingsCreated: 'number.integer >= 0',
      monthlyNumberOfTransitionExecutionsAllowed: 'number.integer >= 0',
      monthlyNumberOfTransitionExecutionsCreated: 'number.integer >= 0',
      monthlyNumberOfWorkflowExecutionsAllowed: 'number.integer >= 0',
      monthlyNumberOfWorkflowExecutionsCreated: 'number.integer >= 0',
      monthlyUsageSummary: type({}),
      name: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      numberOfAppClientsAllowed: 'number.integer >= 0',
      numberOfAppClientsCreated: 'number.integer >= 0',
      numberOfAssetsAllowed: 'number.integer >= 0',
      numberOfAssetsCreated: 'number.integer >= 0',
      'numberOfDatasetsAllowed?': 'number.integer >= 0',
      'numberOfDatasetsCreated?': 'number.integer >= 0',
      numberOfModelsAllowed: 'number.integer >= 0',
      numberOfModelsCreated: 'number.integer >= 0',
      numberOfSecretsAllowed: 'number.integer >= 0',
      numberOfSecretsCreated: 'number.integer >= 0',
      numberOfTransitionsAllowed: 'number.integer >= 0',
      numberOfTransitionsCreated: 'number.integer >= 0',
      numberOfUsersAllowed: 'number.integer >= 0',
      numberOfUsersCreated: 'number.integer >= 0',
      numberOfWorkflowsAllowed: 'number.integer >= 0',
      numberOfWorkflowsCreated: 'number.integer >= 0',
      organizationId: type('string').and(/^las:organization:[a-z0-9-_]+$/),
      paymentMethodId: type(type('string').and(/^las:payment-method:[a-f0-9]{32}$/)).or('null'),
      planId: type(
        type('string').and(
          /^(|las:organization:[a-z0-9-_]+\/)las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/,
        ),
      ).or('null'),
      updatedBy: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      updatedTime: type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
})

export type Organizations = typeof OrganizationsSchema.infer

export const PatchAppClientIdSchema = type({
  'defaultLoginUrl?': type('string').and(/^http:\/\/localhost.*|^https:\/\/.*/),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'loginUrls?': type(type('string').and(/^http:\/\/localhost.*|^https:\/\/.*/)).array(),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type PatchAppClientId = typeof PatchAppClientIdSchema.infer

export const PatchAssetIdSchema = type({
  'content?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type PatchAssetId = typeof PatchAssetIdSchema.infer

export const PatchDataBundleIdSchema = type({
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type PatchDataBundleId = typeof PatchDataBundleIdSchema.infer

export const PatchDatasetIdSchema = type({
  'containsPersonallyIdentifiableInformation?': 'boolean',
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'metadata?': type({}),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'retentionInDays?': 'number.integer >= 1',
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type PatchDatasetId = typeof PatchDatasetIdSchema.infer

export const PatchDocumentIdSchema = type({
  'datasetId?': type('string').and(/^las:dataset:[a-f0-9]{32}$/),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'groundTruth?': type(
    type(
      type({
        label: type('string')
          .and(/^[0-9A-Za-z-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        value: type(
          type(
            type(
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
                  ),
              ).or('null'),
            ).or('boolean | null'),
          ).or('number | null'),
        ).or(type(GroundTruthListSchema).or('null')),
        '+': 'reject',
      }),
    ).array(),
  ).or('null'),
  'metadata?': type({}),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'retentionInDays?': 'number.integer >= 1',
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type PatchDocumentId = typeof PatchDocumentIdSchema.infer

export const PatchModelIdSchema = type({
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'fieldConfig?': type({
    '[string]': type(
      type({
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'enum?': type(
          type(
            type('string')
              .and(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/)
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
              ),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 500'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'maxLength?': 'number.integer >= 1 & number.integer <= 512',
        type: "'amount' | 'date' | 'digits' | 'enum' | 'numeric' | 'string'",
      }),
    ).or(
      type({
        fields: type({
          '[string]': type({
            'description?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
              ),
            ).or('null'),
            'enum?': type(
              type(
                type('string')
                  .and(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/)
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
                  ),
              ).array(),
            )
              .and(type('1 <= unknown[] <= 500'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            'maxLength?': 'number.integer >= 1 & number.integer <= 512',
            type: "'amount' | 'date' | 'digits' | 'enum' | 'numeric' | 'string'",
          }),
        }),
        type: "'lines'",
      }),
    ),
  }),
  'height?': 'number.integer >= 97 & number.integer <= 1921',
  'metadata?': type({}),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'postprocessConfig?': type(type({ strategy: "'BEST_FIRST'", '+': 'reject' })).or(
    type({
      parameters: type({ 'collapse?': 'boolean', n: 'number.integer >= 1 & number.integer <= 3' }),
      strategy: "'BEST_N_PAGES'",
      '+': 'reject',
    }),
  ),
  'preprocessConfig?': type({
    autoRotate: 'boolean',
    imageQuality: "'LOW' | 'HIGH'",
    maxPages: 'number.integer >= 1 & number.integer <= 3',
    '+': 'reject',
  }),
  'trainingId?': type(type('string').and(/^las:model-training:[a-f0-9]{32}$/)).or('null'),
  'width?': 'number.integer >= 97 & number.integer <= 1921',
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type PatchModelId = typeof PatchModelIdSchema.infer

export const PatchOrganizationIdSchema = type({
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'paymentMethodId?': type('string').and(/^las:payment-method:[a-f0-9]{32}$/),
  'planId?': type('string').and(
    /^(|las:organization:[a-z0-9-_]+\/)las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/,
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type PatchOrganizationId = typeof PatchOrganizationIdSchema.infer

export const PatchPaymentMethodIdSchema = type({
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'stripeSetupIntentSecret?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type PatchPaymentMethodId = typeof PatchPaymentMethodIdSchema.infer

export const PatchSecretIdSchema = type({
  'data?': type({}),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type PatchSecretId = typeof PatchSecretIdSchema.infer

export const PatchTrainingIdSchema = type({
  'deploymentEnvironmentId?': type(
    type('string').and(
      /^(|las:organization:[a-z0-9-_]+\/)las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/,
    ),
  ).or('null'),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'metadata?': type({}),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'status?': "'cancelled'",
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type PatchTrainingId = typeof PatchTrainingIdSchema.infer

export const PatchTransistionExecutionIdSchema = type(type({ 'status?': "'succeeded'" })).or(
  type({ 'status?': "'failed' | 'rejected' | 'retry'" }),
)

export type PatchTransistionExecutionId = typeof PatchTransistionExecutionIdSchema.infer

export const PatchTransitionIdSchema = type({
  'assets?': type({ 'jsRemoteComponent?': type('string').and(/^las:asset:[a-f0-9]{32}$/) }).narrow(
    (data) =>
      Object.entries(data).every(
        ([key, value]) =>
          ['jsRemoteComponent'].includes(key) ||
          type('string')
            .and(/^las:asset:[a-f0-9]{32}$/)
            .allows(value),
      ),
  ),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'environment?': type({ '[string]': 'string' }),
  'environmentSecrets?': type(type('string').and(/^las:secret:[a-f0-9]{32}$/)).array(),
  'inputJsonSchema?': type({}),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'outputJsonSchema?': type({}),
  'parameters?': type(
    type({
      'cpu?': '256 | 512 | 1024',
      'environment?': type(type({ '[string]': 'string' })).or('null'),
      'environmentSecrets?': type(type(type('string').and(/^las:secret:[a-f0-9]{32}$/)).array()).or(
        'null',
      ),
      'imageUrl?': 'string',
      'memory?': '512 | 1024 | 2048 | 4096 | 8192',
      'secretId?': type(type('string').and(/^las:secret:[a-f0-9]{32}$/)).or('null'),
      '+': 'reject',
    }),
  ).or(
    type({
      'assets?': type({
        'jsRemoteComponent?': type('string').and(/^las:asset:[a-f0-9]{32}$/),
      }).narrow((data) =>
        Object.entries(data).every(
          ([key, value]) =>
            ['jsRemoteComponent'].includes(key) ||
            type('string')
              .and(/^las:asset:[a-f0-9]{32}$/)
              .allows(value),
        ),
      ),
      '+': 'reject',
    }),
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type PatchTransitionId = typeof PatchTransitionIdSchema.infer

export const PatchUserIdSchema = type({
  'avatar?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 131072 || ctx.mustBe('at most 131072 characters'),
    ),
  ).or('null'),
  'metadata?': type({}),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type PatchUserId = typeof PatchUserIdSchema.infer

export const PatchWorkflowExecutionIdSchema = type({
  nextTransitionId: type(type('string').and(/^las:transition:[a-f0-9]{32}$/)).or(
    type('string').and(/^las:transition:commons-[0-9A-Za-z-]+$/),
  ),
  '+': 'reject',
})

export type PatchWorkflowExecutionId = typeof PatchWorkflowExecutionIdSchema.infer

export const PatchWorkflowIdSchema = type({
  'completedConfig?': type({
    'environment?': type({ '[string]': 'string' }),
    'environmentSecrets?': type(type('string').and(/^las:secret:[a-f0-9]{32}$/)).array(),
    imageUrl: 'string',
    'secretId?': type('string').and(/^las:secret:[a-f0-9]{32}$/),
    '+': 'reject',
  }),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'errorConfig?': type({
    'email?': type('string').and(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
    'manualRetry?': 'boolean',
    '+': 'reject',
  }),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type PatchWorkflowId = typeof PatchWorkflowIdSchema.infer

export const PaymentMethodSchema = type({
  createdBy: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  createdTime: type(
    type('string').and(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    ),
  ).or('null'),
  description: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  details: type(type({})).or('null'),
  name: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  paymentMethodId: type('string').and(/^las:payment-method:[a-f0-9]{32}$/),
  'stripePublishableKey?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'stripeSetupIntentSecret?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  updatedBy: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  updatedTime: type(
    type('string').and(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    ),
  ).or('null'),
  '+': 'reject',
})

export type PaymentMethod = typeof PaymentMethodSchema.infer

export const PaymentMethodsSchema = type({
  nextToken: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  paymentMethods: type(
    type({
      createdBy: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      createdTime: type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      description: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      details: type(type({})).or('null'),
      name: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      paymentMethodId: type('string').and(/^las:payment-method:[a-f0-9]{32}$/),
      'stripePublishableKey?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'stripeSetupIntentSecret?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      updatedBy: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      updatedTime: type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
})

export type PaymentMethods = typeof PaymentMethodsSchema.infer

export const PlanSchema = type({
  'activeModels?': type(type({})).or('null'),
  available: 'boolean',
  currency: "'USD' | 'EUR' | 'NOK'",
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'fieldPredictions?': type(type({})).or('null'),
  'gpuHours?': type(type({})).or('null'),
  latest: 'number.integer >= 1',
  'license?': type(type({})).or('null'),
  'modelDeploymentUnits?': type(type({})).or('null'),
  name: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  organizationId: type(type('string').and(/^las:organization:[a-z0-9-_]+$/)).or('null'),
  planId: type('string').and(/^las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/),
  '+': 'reject',
})

export type Plan = typeof PlanSchema.infer

export const PlansSchema = type({
  nextToken: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  plans: type(
    type({
      'activeModels?': type(type({})).or('null'),
      available: 'boolean',
      currency: "'USD' | 'EUR' | 'NOK'",
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'fieldPredictions?': type(type({})).or('null'),
      'gpuHours?': type(type({})).or('null'),
      latest: 'number.integer >= 1',
      'license?': type(type({})).or('null'),
      'modelDeploymentUnits?': type(type({})).or('null'),
      name: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      organizationId: type(type('string').and(/^las:organization:[a-z0-9-_]+$/)).or('null'),
      planId: type('string').and(/^las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/),
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
})

export type Plans = typeof PlansSchema.infer

export const PostAppClientsSchema = type({
  'callbackUrls?': type(type('string').and(/^http:\/\/localhost.*|^https:\/\/.*/)).array(),
  'defaultLoginUrl?': type('string').and(/^http:\/\/localhost.*|^https:\/\/.*/),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'generateSecret?': 'boolean',
  'loginUrls?': type(type('string').and(/^http:\/\/localhost.*|^https:\/\/.*/)).array(),
  'logoutUrls?': type(type('string').and(/^http:\/\/localhost.*|^https:\/\/.*/)).array(),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  '+': 'reject',
})

export type PostAppClients = typeof PostAppClientsSchema.infer

export const PostAssetsSchema = type({
  content: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 6250000 || ctx.mustBe('at most 6250000 characters')),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  '+': 'reject',
})

export type PostAssets = typeof PostAssetsSchema.infer

export const PostDataBundlesSchema = type({
  'datasetIds?': type(type(type('string').and(/^las:dataset:[a-f0-9]{32}$/)).array()).and(
    type('unknown[] >= 1'),
  ),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  '+': 'reject',
})

export type PostDataBundles = typeof PostDataBundlesSchema.infer

export const PostDatasetsSchema = type({
  'containsPersonallyIdentifiableInformation?': 'boolean',
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'metadata?': type({}),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'retentionInDays?': 'number.integer >= 1',
  '+': 'reject',
})

export type PostDatasets = typeof PostDatasetsSchema.infer

export const PostDocumentsSchema = type({
  'consentId?': type('string').and(/^las:consent:[a-f0-9]{32}$/),
  content: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 6250000 || ctx.mustBe('at most 6250000 characters')),
  contentType: "'application/pdf' | 'image/jpeg' | 'image/png' | 'image/tiff' | null",
  'datasetId?': type('string').and(/^las:dataset:[a-f0-9]{32}$/),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'groundTruth?': type(
    type({
      label: type('string')
        .and(/^[0-9A-Za-z-_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      value: type(
        type(
          type(
            type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
                .narrow(
                  (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
                ),
            ).or('null'),
          ).or('boolean | null'),
        ).or('number | null'),
      ).or(type(GroundTruthListSchema).or('null')),
      '+': 'reject',
    }),
  ).array(),
  'metadata?': type({}),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'retentionInDays?': 'number.integer >= 1',
  '+': 'reject',
})

export type PostDocuments = typeof PostDocumentsSchema.infer

export const PostHeartbeatsSchema = type({})

export type PostHeartbeats = typeof PostHeartbeatsSchema.infer

export const PostModelsSchema = type({
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  fieldConfig: type({
    '[string]': type(
      type({
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'enum?': type(
          type(
            type('string')
              .and(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/)
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
              ),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 500'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'maxLength?': 'number.integer >= 1 & number.integer <= 512',
        type: "'amount' | 'date' | 'digits' | 'enum' | 'numeric' | 'string'",
      }),
    ).or(
      type({
        fields: type({
          '[string]': type({
            'description?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
              ),
            ).or('null'),
            'enum?': type(
              type(
                type('string')
                  .and(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/)
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
                  ),
              ).array(),
            )
              .and(type('1 <= unknown[] <= 500'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            'maxLength?': 'number.integer >= 1 & number.integer <= 512',
            type: "'amount' | 'date' | 'digits' | 'enum' | 'numeric' | 'string'",
          }),
        }),
        type: "'lines'",
      }),
    ),
  }),
  'height?': 'number.integer >= 97 & number.integer <= 1921',
  'metadata?': type({}),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'postprocessConfig?': type(type({ strategy: "'BEST_FIRST'", '+': 'reject' })).or(
    type({
      parameters: type({ 'collapse?': 'boolean', n: 'number.integer >= 1 & number.integer <= 3' }),
      strategy: "'BEST_N_PAGES'",
      '+': 'reject',
    }),
  ),
  'preprocessConfig?': type({
    autoRotate: 'boolean',
    imageQuality: "'LOW' | 'HIGH'",
    maxPages: 'number.integer >= 1 & number.integer <= 3',
    '+': 'reject',
  }),
  'width?': 'number.integer >= 97 & number.integer <= 1921',
  '+': 'reject',
})

export type PostModels = typeof PostModelsSchema.infer

export const PostOrganizationsSchema = type({
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  '+': 'reject',
})

export type PostOrganizations = typeof PostOrganizationsSchema.infer

export const PostPaymentMethodsSchema = type({
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  '+': 'reject',
})

export type PostPaymentMethods = typeof PostPaymentMethodsSchema.infer

export const PostPredictionsSchema = type({
  'autoRotate?': 'boolean',
  documentId: type('string').and(/^las:document:[a-f0-9]{32}$/),
  'imageQuality?': "'LOW' | 'HIGH'",
  'maxPages?': 'number.integer >= 1 & number.integer <= 3',
  modelId: type('string').and(/^(|las:organization:[a-z0-9-_]+\/)las:model:[a-z0-9-_]+$/),
  'postprocessConfig?': type(type({ strategy: "'BEST_FIRST'", '+': 'reject' })).or(
    type({
      parameters: type({ 'collapse?': 'boolean', n: 'number.integer >= 1 & number.integer <= 3' }),
      strategy: "'BEST_N_PAGES'",
      '+': 'reject',
    }),
  ),
  'rotation?': '0 | 90 | 180 | 270',
  'trainingId?': type('string').and(/^las:model-training:[a-f0-9]{32}$/),
  '+': 'reject',
})

export type PostPredictions = typeof PostPredictionsSchema.infer

export const PostSecretsSchema = type({
  data: type({}),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  '+': 'reject',
})

export type PostSecrets = typeof PostSecretsSchema.infer

export const PostSignUpSchema = type({
  email: type('string').and(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  password: type('string').and(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[\^$*.\[\]{}\(\)?\-"!@#%&\/,><':;|_~`])\S{8,99}$/,
  ),
  reCaptchaResponse: 'string',
  '+': 'reject',
})

export type PostSignUp = typeof PostSignUpSchema.infer

export const PostTrainingsSchema = type({
  'dataBundleIds?': type(
    type(type('string').and(/^las:model-data-bundle:[a-f0-9]{32}$/)).array(),
  ).and(type('unknown[] >= 1')),
  'dataScientistAssistance?': 'boolean',
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'instanceType?': "'small-gpu' | 'medium-gpu' | 'large-gpu' | null",
  'metadata?': type({}),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'warmStartConfig?': type({
    trainingId: type('string').and(/^las:model-training:[a-f0-9]{32}$/),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type PostTrainings = typeof PostTrainingsSchema.infer

export const PostTransitionExecutionSchema = type({})

export type PostTransitionExecution = typeof PostTransitionExecutionSchema.infer

export const PostTransitionsSchema = type({
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'inputJsonSchema?': type({}),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'outputJsonSchema?': type({}),
  'parameters?': type(
    type({
      'cpu?': '256 | 512 | 1024',
      'environment?': type({ '[string]': 'string' }),
      'environmentSecrets?': type(type('string').and(/^las:secret:[a-f0-9]{32}$/)).array(),
      imageUrl: 'string',
      'memory?': '512 | 1024 | 2048 | 4096 | 8192',
      'secretId?': type('string').and(/^las:secret:[a-f0-9]{32}$/),
      '+': 'reject',
    }),
  ).or(
    type({
      'assets?': type({
        'jsRemoteComponent?': type('string').and(/^las:asset:[a-f0-9]{32}$/),
      }).narrow((data) =>
        Object.entries(data).every(
          ([key, value]) =>
            ['jsRemoteComponent'].includes(key) ||
            type('string')
              .and(/^las:asset:[a-f0-9]{32}$/)
              .allows(value),
        ),
      ),
      '+': 'reject',
    }),
  ),
  'timeoutInSeconds?': 'number.integer >= 60 & number.integer <= 1800',
  transitionType: "'docker' | 'manual'",
  '+': 'reject',
})

export type PostTransitions = typeof PostTransitionsSchema.infer

export const PostUsersSchema = type({
  'appClientId?': type('string').and(/^las:app-client:[a-z0-9-_]+$/),
  'avatar?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 131072 || ctx.mustBe('at most 131072 characters'),
    ),
  ).or('null'),
  email: type('string').and(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
  'metadata?': type({}),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  '+': 'reject',
})

export type PostUsers = typeof PostUsersSchema.infer

export const PostWorkflowExecutionsSchema = type({ input: type({}), '+': 'reject' })

export type PostWorkflowExecutions = typeof PostWorkflowExecutionsSchema.infer

export const PostWorkflowsSchema = type({
  'completedConfig?': type({
    'environment?': type({ '[string]': 'string' }),
    'environmentSecrets?': type(type('string').and(/^las:secret:[a-f0-9]{32}$/)).array(),
    imageUrl: 'string',
    'secretId?': type('string').and(/^las:secret:[a-f0-9]{32}$/),
    '+': 'reject',
  }),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'errorConfig?': type({
    'email?': type('string').and(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
    'manualRetry?': 'boolean',
    '+': 'reject',
  }),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  specification: type({
    definition: type({}),
    'language?': "'ASL'",
    'version?': "'1.0.0'",
    '+': 'reject',
  }),
  '+': 'reject',
})

export type PostWorkflows = typeof PostWorkflowsSchema.infer

export const PredictionSchema = type({
  'createdBy?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'createdTime?': type(
    type('string').and(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    ),
  ).or('null'),
  documentId: type('string').and(/^las:document:[a-f0-9]{32}$/),
  inferenceTime: 'number >= 0',
  modelId: type('string').and(/^(|las:organization:[a-z0-9-_]+\/)las:model:[a-z0-9-_]+$/),
  predictionId: type('string').and(/^las:prediction:[a-f0-9]{32}$/),
  predictions: type(
    type(
      type({
        confidence: 'number >= 0 & number <= 1',
        label: type('string')
          .and(/^[0-9A-Za-z-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        'location?': type(type('number >= 0 & number <= 1').array()).and(type('unknown[] == 4')),
        'page?': 'number.integer >= 0',
        value: type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        ).or('null'),
        '+': 'reject',
      }),
    ).or(
      type({
        label: type('string')
          .and(/^[0-9A-Za-z-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        'page?': 'number.integer >= 0',
        value: type(
          type(
            type({
              confidence: 'number >= 0 & number <= 1',
              label: type('string')
                .and(/^[0-9A-Za-z-_]+$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
                ),
              'location?': type(type('number >= 0 & number <= 1').array()).and(
                type('unknown[] == 4'),
              ),
              'page?': 'number.integer >= 0',
              value: type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
                  ),
              ).or('null'),
              '+': 'reject',
            }),
          ).array(),
        ).array(),
        '+': 'reject',
      }),
    ),
  ).array(),
  'trainingId?': type(type('string').and(/^las:model-training:[a-f0-9]{32}$/)).or('null'),
  '+': 'reject',
})

export type Prediction = typeof PredictionSchema.infer

export const PredictionsSchema = type({
  nextToken: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'order?': "'ascending' | 'descending'",
  predictions: type(
    type({
      'createdBy?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'createdTime?': type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      documentId: type('string').and(/^las:document:[a-f0-9]{32}$/),
      inferenceTime: 'number >= 0',
      modelId: type('string').and(/^(|las:organization:[a-z0-9-_]+\/)las:model:[a-z0-9-_]+$/),
      predictionId: type('string').and(/^las:prediction:[a-f0-9]{32}$/),
      predictions: type(
        type(
          type({
            confidence: 'number >= 0 & number <= 1',
            label: type('string')
              .and(/^[0-9A-Za-z-_]+$/)
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
            'location?': type(type('number >= 0 & number <= 1').array()).and(
              type('unknown[] == 4'),
            ),
            'page?': 'number.integer >= 0',
            value: type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
                ),
            ).or('null'),
            '+': 'reject',
          }),
        ).or(
          type({
            label: type('string')
              .and(/^[0-9A-Za-z-_]+$/)
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
            'page?': 'number.integer >= 0',
            value: type(
              type(
                type({
                  confidence: 'number >= 0 & number <= 1',
                  label: type('string')
                    .and(/^[0-9A-Za-z-_]+$/)
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
                    ),
                  'location?': type(type('number >= 0 & number <= 1').array()).and(
                    type('unknown[] == 4'),
                  ),
                  'page?': 'number.integer >= 0',
                  value: type(
                    type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
                      ),
                  ).or('null'),
                  '+': 'reject',
                }),
              ).array(),
            ).array(),
            '+': 'reject',
          }),
        ),
      ).array(),
      'trainingId?': type(type('string').and(/^las:model-training:[a-f0-9]{32}$/)).or('null'),
      '+': 'reject',
    }),
  ).array(),
  'sortBy?': "'createdTime'",
  '+': 'reject',
})

export type Predictions = typeof PredictionsSchema.infer

export const ProfileSchema = type({
  'createdTime?': type(
    type('string').and(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    ),
  ).or('null'),
  'email?': type('string').and(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
  'familyName?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'givenName?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'locale?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'metadata?': type(type({})).or('null'),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'picture?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  profileId: type('string').and(/^las:profile:[a-f0-9]{32}$/),
  'updatedTime?': type(
    type('string').and(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    ),
  ).or('null'),
  '+': 'reject',
})

export type Profile = typeof ProfileSchema.infer

export const SecretSchema = type({
  createdBy: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  createdTime: type(
    type('string').and(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    ),
  ).or('null'),
  description: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  name: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  secretId: type('string').and(/^las:secret:[a-f0-9]{32}$/),
  updatedBy: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  updatedTime: type(
    type('string').and(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    ),
  ).or('null'),
  '+': 'reject',
})

export type Secret = typeof SecretSchema.infer

export const SecretsSchema = type({
  nextToken: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  secrets: type(
    type({
      createdBy: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      createdTime: type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      description: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      name: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      secretId: type('string').and(/^las:secret:[a-f0-9]{32}$/),
      updatedBy: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      updatedTime: type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
})

export type Secrets = typeof SecretsSchema.infer

export const SignUpSchema = type({
  clientId: 'string',
  username: type('string').and(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
  '+': 'reject',
})

export type SignUp = typeof SignUpSchema.infer

export const TrainingSchema = type({
  createdBy: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  createdTime: type(
    type('string').and(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    ),
  ).or('null'),
  dataBundleIds: type(type('string').and(/^las:model-data-bundle:[a-f0-9]{32}$/)).array(),
  'dataScientistAssistance?': 'boolean',
  'deploymentEnvironmentId?': type(
    type('string').and(
      /^(|las:organization:[a-z0-9-_]+\/)las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/,
    ),
  ).or('null'),
  description: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  evaluation: type({}),
  gpuHours: 'number >= 0 | null',
  instanceType: "'small-gpu' | 'medium-gpu' | 'large-gpu'",
  metadata: type(type({})).or('null'),
  modelId: type('string').and(/^las:model:[a-z0-9-_]+$/),
  name: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  status: "'waiting-for-approval' | 'pending' | 'running' | 'succeeded' | 'failed' | 'cancelled'",
  trainingId: type('string').and(/^las:model-training:[a-f0-9]{32}$/),
  updatedBy: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  updatedTime: type(
    type('string').and(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    ),
  ).or('null'),
  'warmStartConfig?': type(
    type({ trainingId: type('string').and(/^las:model-training:[a-f0-9]{32}$/), '+': 'reject' }),
  ).or(type({ '+': 'reject' })),
  '+': 'reject',
})

export type Training = typeof TrainingSchema.infer

export const TrainingsSchema = type({
  nextToken: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'status?': type(
    "'waiting-for-approval' | 'pending' | 'running' | 'succeeded' | 'failed' | 'cancelled'",
  ).array(),
  trainings: type(
    type({
      createdBy: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      createdTime: type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      dataBundleIds: type(type('string').and(/^las:model-data-bundle:[a-f0-9]{32}$/)).array(),
      'dataScientistAssistance?': 'boolean',
      'deploymentEnvironmentId?': type(
        type('string').and(
          /^(|las:organization:[a-z0-9-_]+\/)las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/,
        ),
      ).or('null'),
      description: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      evaluation: type({}),
      gpuHours: 'number >= 0 | null',
      instanceType: "'small-gpu' | 'medium-gpu' | 'large-gpu'",
      metadata: type(type({})).or('null'),
      modelId: type('string').and(/^las:model:[a-z0-9-_]+$/),
      name: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      status:
        "'waiting-for-approval' | 'pending' | 'running' | 'succeeded' | 'failed' | 'cancelled'",
      trainingId: type('string').and(/^las:model-training:[a-f0-9]{32}$/),
      updatedBy: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      updatedTime: type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      'warmStartConfig?': type(
        type({
          trainingId: type('string').and(/^las:model-training:[a-f0-9]{32}$/),
          '+': 'reject',
        }),
      ).or(type({ '+': 'reject' })),
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
})

export type Trainings = typeof TrainingsSchema.infer

export const TransitionSchema = type({
  'assets?': type({ 'jsRemoteComponent?': type('string').and(/^las:asset:[a-f0-9]{32}$/) }).narrow(
    (data) =>
      Object.entries(data).every(
        ([key, value]) =>
          ['jsRemoteComponent'].includes(key) ||
          type('string')
            .and(/^las:asset:[a-f0-9]{32}$/)
            .allows(value),
      ),
  ),
  createdBy: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  createdTime: type(
    type('string').and(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    ),
  ).or('null'),
  description: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'inputJsonSchema?': type({}),
  name: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'outputJsonSchema?': type({}),
  parameters: type({}),
  timeoutInSeconds: 'number.integer >= 60 & number.integer <= 1800',
  transitionId: type(type('string').and(/^las:transition:[a-f0-9]{32}$/)).or(
    type('string').and(/^las:transition:commons-[0-9A-Za-z-]+$/),
  ),
  transitionType: "'docker' | 'manual'",
  updatedBy: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  updatedTime: type(
    type('string').and(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    ),
  ).or('null'),
  '+': 'reject',
})

export type Transition = typeof TransitionSchema.infer

export const TransitionExecutionSchema = type({
  completedBy: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'endTime?': type(
    type('string').and(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    ),
  ).or('null'),
  executionId: type('string').and(/^las:transition-execution:[a-f0-9]{32}$/),
  input: type(type({})).or('null'),
  'logId?': type(type('string').and(/^las:log:[a-f0-9]{32}$/)).or('null'),
  'startTime?': type(
    type('string').and(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    ),
  ).or('null'),
  status: "'running' | 'succeeded' | 'failed' | 'rejected' | 'retry'",
  transitionId: type(type('string').and(/^las:transition:[a-f0-9]{32}$/)).or(
    type('string').and(/^las:transition:commons-[0-9A-Za-z-]+$/),
  ),
  '+': 'reject',
})

export type TransitionExecution = typeof TransitionExecutionSchema.infer

export const TransitionExecutionsSchema = type({
  executions: type(
    type({
      completedBy: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'endTime?': type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      executionId: type('string').and(/^las:transition-execution:[a-f0-9]{32}$/),
      input: type(type({})).or('null'),
      'logId?': type(type('string').and(/^las:log:[a-f0-9]{32}$/)).or('null'),
      'startTime?': type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      status: "'running' | 'succeeded' | 'failed' | 'rejected' | 'retry'",
      transitionId: type(type('string').and(/^las:transition:[a-f0-9]{32}$/)).or(
        type('string').and(/^las:transition:commons-[0-9A-Za-z-]+$/),
      ),
      '+': 'reject',
    }),
  ).array(),
  nextToken: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'status?': type("'running' | 'succeeded' | 'failed' | 'rejected' | 'retry'").array(),
  transitionId: type(type('string').and(/^las:transition:[a-f0-9]{32}$/)).or(
    type('string').and(/^las:transition:commons-[0-9A-Za-z-]+$/),
  ),
  '+': 'reject',
})

export type TransitionExecutions = typeof TransitionExecutionsSchema.infer

export const TransitionsSchema = type({
  nextToken: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'transitionType?': type("'docker' | 'manual'").array(),
  transitions: type(
    type({
      'assets?': type({
        'jsRemoteComponent?': type('string').and(/^las:asset:[a-f0-9]{32}$/),
      }).narrow((data) =>
        Object.entries(data).every(
          ([key, value]) =>
            ['jsRemoteComponent'].includes(key) ||
            type('string')
              .and(/^las:asset:[a-f0-9]{32}$/)
              .allows(value),
        ),
      ),
      createdBy: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      createdTime: type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      description: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'inputJsonSchema?': type({}),
      name: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'outputJsonSchema?': type({}),
      parameters: type({}),
      timeoutInSeconds: 'number.integer >= 60 & number.integer <= 1800',
      transitionId: type(type('string').and(/^las:transition:[a-f0-9]{32}$/)).or(
        type('string').and(/^las:transition:commons-[0-9A-Za-z-]+$/),
      ),
      transitionType: "'docker' | 'manual'",
      updatedBy: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      updatedTime: type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
})

export type Transitions = typeof TransitionsSchema.infer

export const UserSchema = type({
  'avatar?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 131072 || ctx.mustBe('at most 131072 characters'),
    ),
  ).or('null'),
  createdBy: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  createdTime: type(
    type('string').and(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    ),
  ).or('null'),
  email: type('string').and(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
  'metadata?': type(type({})).or('null'),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'profileId?': type(type('string').and(/^las:profile:[a-f0-9]{32}$/)).or('null'),
  updatedBy: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  updatedTime: type(
    type('string').and(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    ),
  ).or('null'),
  userId: type('string').and(/^las:user:[a-f0-9]{32}$/),
  '+': 'reject',
})

export type User = typeof UserSchema.infer

export const UsersSchema = type({
  nextToken: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  users: type(
    type({
      'avatar?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 131072 || ctx.mustBe('at most 131072 characters'),
        ),
      ).or('null'),
      createdBy: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      createdTime: type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      email: type('string').and(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
      'metadata?': type(type({})).or('null'),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'profileId?': type(type('string').and(/^las:profile:[a-f0-9]{32}$/)).or('null'),
      updatedBy: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      updatedTime: type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      userId: type('string').and(/^las:user:[a-f0-9]{32}$/),
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
})

export type Users = typeof UsersSchema.infer

export const WorkflowSchema = type({
  completedConfig: type(
    type({
      'environment?': type({ '[string]': 'string' }),
      'environmentSecrets?': type(type('string').and(/^las:secret:[a-f0-9]{32}$/)).array(),
      imageUrl: 'string',
      'secretId?': type('string').and(/^las:secret:[a-f0-9]{32}$/),
      '+': 'reject',
    }),
  ).or('null'),
  createdBy: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  createdTime: type(
    type('string').and(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    ),
  ).or('null'),
  description: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  errorConfig: type(
    type({
      'email?': type('string').and(
        /^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/,
      ),
      'manualRetry?': 'boolean',
      '+': 'reject',
    }),
  ).or('null'),
  name: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  numberOfRunningExecutions: 'number.integer',
  updatedBy: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  updatedTime: type(
    type('string').and(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    ),
  ).or('null'),
  workflowId: type('string').and(/^las:workflow:[a-f0-9]{32}$/),
  '+': 'reject',
})

export type Workflow = typeof WorkflowSchema.infer

export const WorkflowExecutionSchema = type({
  'completedBy?': type(
    type(type('string').and(/^las:user:[a-f0-9]{32}$/)).or(
      type('string').and(/^las:app-client:[a-z0-9-_]+$/),
    ),
  ).array(),
  'completedTaskLogId?': type(type('string').and(/^las:log:[a-f0-9]{32}$/)).or('null'),
  endTime: type(
    type('string').and(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    ),
  ).or('null'),
  'events?': type(type({})).array(),
  executionId: type('string').and(/^las:workflow-execution:[a-f0-9]{32}$/),
  input: type(type({})).or('null'),
  'logId?': type(type('string').and(/^las:log:[a-f0-9]{32}$/)).or('null'),
  output: type(type({})).or('null'),
  startTime: type(
    type('string').and(
      /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
    ),
  ).or('null'),
  status: "'running' | 'succeeded' | 'failed' | 'rejected' | 'retry' | 'error'",
  transitionExecutions: type(type({})).or('null'),
  workflowId: type('string').and(/^las:workflow:[a-f0-9]{32}$/),
  '+': 'reject',
})

export type WorkflowExecution = typeof WorkflowExecutionSchema.infer

export const WorkflowExecutionsSchema = type({
  executions: type(
    type({
      'completedBy?': type(
        type(type('string').and(/^las:user:[a-f0-9]{32}$/)).or(
          type('string').and(/^las:app-client:[a-z0-9-_]+$/),
        ),
      ).array(),
      'completedTaskLogId?': type(type('string').and(/^las:log:[a-f0-9]{32}$/)).or('null'),
      endTime: type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      'events?': type(type({})).array(),
      executionId: type('string').and(/^las:workflow-execution:[a-f0-9]{32}$/),
      input: type(type({})).or('null'),
      'logId?': type(type('string').and(/^las:log:[a-f0-9]{32}$/)).or('null'),
      output: type(type({})).or('null'),
      startTime: type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      status: "'running' | 'succeeded' | 'failed' | 'rejected' | 'retry' | 'error'",
      transitionExecutions: type(type({})).or('null'),
      workflowId: type('string').and(/^las:workflow:[a-f0-9]{32}$/),
      '+': 'reject',
    }),
  ).array(),
  nextToken: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'order?': "'ascending' | 'descending'",
  'sortBy?': "'startTime' | 'endTime'",
  'status?': type("'running' | 'succeeded' | 'failed' | 'rejected' | 'retry' | 'error'").array(),
  workflowId: type('string').and(/^las:workflow:[a-f0-9]{32}$/),
  '+': 'reject',
})

export type WorkflowExecutions = typeof WorkflowExecutionsSchema.infer

export const WorkflowsSchema = type({
  nextToken: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  workflows: type(
    type({
      completedConfig: type(
        type({
          'environment?': type({ '[string]': 'string' }),
          'environmentSecrets?': type(type('string').and(/^las:secret:[a-f0-9]{32}$/)).array(),
          imageUrl: 'string',
          'secretId?': type('string').and(/^las:secret:[a-f0-9]{32}$/),
          '+': 'reject',
        }),
      ).or('null'),
      createdBy: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      createdTime: type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      description: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      errorConfig: type(
        type({
          'email?': type('string').and(
            /^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/,
          ),
          'manualRetry?': 'boolean',
          '+': 'reject',
        }),
      ).or('null'),
      name: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      numberOfRunningExecutions: 'number.integer',
      updatedBy: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      updatedTime: type(
        type('string').and(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ).or('null'),
      workflowId: type('string').and(/^las:workflow:[a-f0-9]{32}$/),
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
})

export type Workflows = typeof WorkflowsSchema.infer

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
  query: { '~standard': type({ 'nextToken?': 'string', 'maxResults?': 'string' })['~standard'] },
  response: { '~standard': AppClientsSchema['~standard'] },
})

export const postAppClientsHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': PostAppClientsSchema['~standard'] },
  response: { '~standard': AppClientSchema['~standard'] },
})

export const optionsAppClientsHandler = defineHandler({
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const deleteAppClientsAppClientIdHandler = defineHandler({
  param: { '~standard': type({ appClientId: 'string' })['~standard'] },
  response: { '~standard': AppClientSchema['~standard'] },
})

export const optionsAppClientsAppClientIdHandler = defineHandler({
  param: { '~standard': type({ appClientId: 'string' })['~standard'] },
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchAppClientsAppClientIdHandler = defineHandler({
  param: { '~standard': type({ appClientId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': PatchAppClientIdSchema['~standard'] },
  response: { '~standard': AppClientSchema['~standard'] },
})

export const getAssetsHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string', 'maxResults?': 'string' })['~standard'] },
  response: { '~standard': AssetsSchema['~standard'] },
})

export const postAssetsHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': PostAssetsSchema['~standard'] },
  response: { '~standard': AssetSchema['~standard'] },
})

export const optionsAssetsHandler = defineHandler({
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getAssetsAssetIdHandler = defineHandler({
  param: { '~standard': type({ assetId: 'string' })['~standard'] },
  response: { '~standard': AssetSchema['~standard'] },
})

export const deleteAssetsAssetIdHandler = defineHandler({
  param: { '~standard': type({ assetId: 'string' })['~standard'] },
  response: { '~standard': AssetSchema['~standard'] },
})

export const optionsAssetsAssetIdHandler = defineHandler({
  param: { '~standard': type({ assetId: 'string' })['~standard'] },
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchAssetsAssetIdHandler = defineHandler({
  param: { '~standard': type({ assetId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': PatchAssetIdSchema['~standard'] },
  response: { '~standard': AssetSchema['~standard'] },
})

export const getDatasetsHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string', 'maxResults?': 'string' })['~standard'] },
  response: { '~standard': DatasetsSchema['~standard'] },
})

export const postDatasetsHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': PostDatasetsSchema['~standard'] },
  response: { '~standard': DatasetSchema['~standard'] },
})

export const optionsDatasetsHandler = defineHandler({
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getDatasetsDatasetIdHandler = defineHandler({
  param: { '~standard': type({ datasetId: 'string' })['~standard'] },
  response: { '~standard': DatasetSchema['~standard'] },
})

export const deleteDatasetsDatasetIdHandler = defineHandler({
  param: { '~standard': type({ datasetId: 'string' })['~standard'] },
  response: { '~standard': DatasetSchema['~standard'] },
})

export const optionsDatasetsDatasetIdHandler = defineHandler({
  param: { '~standard': type({ datasetId: 'string' })['~standard'] },
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchDatasetsDatasetIdHandler = defineHandler({
  param: { '~standard': type({ datasetId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': PatchDatasetIdSchema['~standard'] },
  response: { '~standard': DatasetSchema['~standard'] },
})

export const getDeploymentEnvironmentsHandler = defineHandler({
  query: {
    '~standard': type({ 'owner?': 'string', 'nextToken?': 'string', 'maxResults?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': DeploymentEnvironmentsSchema['~standard'] },
})

export const optionsDeploymentEnvironmentsHandler = defineHandler({
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getDeploymentEnvironmentsDeploymentEnvironmentIdHandler = defineHandler({
  param: { '~standard': type({ deploymentEnvironmentId: 'string' })['~standard'] },
  response: { '~standard': DeploymentEnvironmentSchema['~standard'] },
})

export const optionsDeploymentEnvironmentsDeploymentEnvironmentIdHandler = defineHandler({
  param: { '~standard': type({ deploymentEnvironmentId: 'string' })['~standard'] },
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getDocumentsHandler = defineHandler({
  query: {
    '~standard': type({
      'datasetId?': 'string',
      'nextToken?': 'string',
      'order?': 'string',
      'documentId?': 'string',
      'consentId?': 'string',
      'maxResults?': 'string',
      'sortBy?': 'string',
    })['~standard'],
  },
  response: { '~standard': DocumentsSchema['~standard'] },
})

export const postDocumentsHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': PostDocumentsSchema['~standard'] },
  response: { '~standard': DocumentSchema['~standard'] },
})

export const deleteDocumentsHandler = defineHandler({
  query: {
    '~standard': type({
      'consentId?': 'string',
      'datasetId?': 'string',
      'nextToken?': 'string',
      'maxResults?': 'string',
    })['~standard'],
  },
  response: { '~standard': DocumentsSchema['~standard'] },
})

export const optionsDocumentsHandler = defineHandler({
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getDocumentsDocumentIdHandler = defineHandler({
  param: { '~standard': type({ documentId: 'string' })['~standard'] },
  response: { '~standard': DocumentSchema['~standard'] },
})

export const deleteDocumentsDocumentIdHandler = defineHandler({
  param: { '~standard': type({ documentId: 'string' })['~standard'] },
  response: { '~standard': DocumentSchema['~standard'] },
})

export const optionsDocumentsDocumentIdHandler = defineHandler({
  param: { '~standard': type({ documentId: 'string' })['~standard'] },
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchDocumentsDocumentIdHandler = defineHandler({
  param: { '~standard': type({ documentId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': PatchDocumentIdSchema['~standard'] },
  response: { '~standard': DocumentSchema['~standard'] },
})

export const getLogsHandler = defineHandler({
  query: {
    '~standard': type({
      'workflowId?': 'string',
      'nextToken?': 'string',
      'order?': 'string',
      'transitionExecutionId?': 'string',
      'transitionId?': 'string',
      'maxResults?': 'string',
      'workflowExecutionId?': 'string',
    })['~standard'],
  },
  response: { '~standard': LogsSchema['~standard'] },
})

export const optionsLogsHandler = defineHandler({
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getLogsLogIdHandler = defineHandler({
  param: { '~standard': type({ logId: 'string' })['~standard'] },
  response: { '~standard': LogSchema['~standard'] },
})

export const optionsLogsLogIdHandler = defineHandler({
  param: { '~standard': type({ logId: 'string' })['~standard'] },
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getModelsHandler = defineHandler({
  query: {
    '~standard': type({ 'owner?': 'string', 'nextToken?': 'string', 'maxResults?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': ModelsSchema['~standard'] },
})

export const postModelsHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': PostModelsSchema['~standard'] },
  response: { '~standard': ModelSchema['~standard'] },
})

export const optionsModelsHandler = defineHandler({
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getModelsModelIdHandler = defineHandler({
  param: { '~standard': type({ modelId: 'string' })['~standard'] },
  response: { '~standard': ModelSchema['~standard'] },
})

export const deleteModelsModelIdHandler = defineHandler({
  param: { '~standard': type({ modelId: 'string' })['~standard'] },
  response: { '~standard': ModelSchema['~standard'] },
})

export const optionsModelsModelIdHandler = defineHandler({
  param: { '~standard': type({ modelId: 'string' })['~standard'] },
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchModelsModelIdHandler = defineHandler({
  param: { '~standard': type({ modelId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': PatchModelIdSchema['~standard'] },
  response: { '~standard': ModelSchema['~standard'] },
})

export const getModelsModelIdDataBundlesHandler = defineHandler({
  param: { '~standard': type({ modelId: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'status?': 'string', 'nextToken?': 'string', 'maxResults?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': DataBundlesSchema['~standard'] },
})

export const postModelsModelIdDataBundlesHandler = defineHandler({
  param: { '~standard': type({ modelId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': PostDataBundlesSchema['~standard'] },
  response: { '~standard': DataBundleSchema['~standard'] },
})

export const optionsModelsModelIdDataBundlesHandler = defineHandler({
  param: { '~standard': type({ modelId: 'string' })['~standard'] },
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const deleteModelsModelIdDataBundlesDataBundleIdHandler = defineHandler({
  param: { '~standard': type({ dataBundleId: 'string', modelId: 'string' })['~standard'] },
  response: { '~standard': DataBundleSchema['~standard'] },
})

export const optionsModelsModelIdDataBundlesDataBundleIdHandler = defineHandler({
  param: { '~standard': type({ dataBundleId: 'string', modelId: 'string' })['~standard'] },
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchModelsModelIdDataBundlesDataBundleIdHandler = defineHandler({
  param: { '~standard': type({ dataBundleId: 'string', modelId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': PatchDataBundleIdSchema['~standard'] },
  response: { '~standard': DataBundleSchema['~standard'] },
})

export const getModelsModelIdTrainingsHandler = defineHandler({
  param: { '~standard': type({ modelId: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'status?': 'string', 'nextToken?': 'string', 'maxResults?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': TrainingsSchema['~standard'] },
})

export const postModelsModelIdTrainingsHandler = defineHandler({
  param: { '~standard': type({ modelId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': PostTrainingsSchema['~standard'] },
  response: { '~standard': TrainingSchema['~standard'] },
})

export const optionsModelsModelIdTrainingsHandler = defineHandler({
  param: { '~standard': type({ modelId: 'string' })['~standard'] },
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const optionsModelsModelIdTrainingsTrainingIdHandler = defineHandler({
  param: { '~standard': type({ modelId: 'string', trainingId: 'string' })['~standard'] },
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchModelsModelIdTrainingsTrainingIdHandler = defineHandler({
  param: { '~standard': type({ modelId: 'string', trainingId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': PatchTrainingIdSchema['~standard'] },
  response: { '~standard': TrainingSchema['~standard'] },
})

export const getOrganizationsHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string', 'maxResults?': 'string' })['~standard'] },
  response: { '~standard': OrganizationsSchema['~standard'] },
})

export const postOrganizationsHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': PostOrganizationsSchema['~standard'] },
  response: { '~standard': OrganizationSchema['~standard'] },
})

export const optionsOrganizationsHandler = defineHandler({
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getOrganizationsOrganizationIdHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  response: { '~standard': OrganizationSchema['~standard'] },
})

export const optionsOrganizationsOrganizationIdHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchOrganizationsOrganizationIdHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': PatchOrganizationIdSchema['~standard'] },
  response: { '~standard': OrganizationSchema['~standard'] },
})

export const getPaymentMethodsHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string', 'maxResults?': 'string' })['~standard'] },
  response: { '~standard': PaymentMethodsSchema['~standard'] },
})

export const postPaymentMethodsHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': PostPaymentMethodsSchema['~standard'] },
  response: { '~standard': PaymentMethodSchema['~standard'] },
})

export const optionsPaymentMethodsHandler = defineHandler({
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getPaymentMethodsPaymentMethodIdHandler = defineHandler({
  param: { '~standard': type({ paymentMethodId: 'string' })['~standard'] },
  response: { '~standard': PaymentMethodSchema['~standard'] },
})

export const deletePaymentMethodsPaymentMethodIdHandler = defineHandler({
  param: { '~standard': type({ paymentMethodId: 'string' })['~standard'] },
  response: { '~standard': PaymentMethodSchema['~standard'] },
})

export const optionsPaymentMethodsPaymentMethodIdHandler = defineHandler({
  param: { '~standard': type({ paymentMethodId: 'string' })['~standard'] },
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchPaymentMethodsPaymentMethodIdHandler = defineHandler({
  param: { '~standard': type({ paymentMethodId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': PatchPaymentMethodIdSchema['~standard'] },
  response: { '~standard': PaymentMethodSchema['~standard'] },
})

export const getPlansHandler = defineHandler({
  query: {
    '~standard': type({ 'owner?': 'string', 'nextToken?': 'string', 'maxResults?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': PlansSchema['~standard'] },
})

export const optionsPlansHandler = defineHandler({
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getPlansPlanIdHandler = defineHandler({
  param: { '~standard': type({ planId: 'string' })['~standard'] },
  response: { '~standard': PlanSchema['~standard'] },
})

export const optionsPlansPlanIdHandler = defineHandler({
  param: { '~standard': type({ planId: 'string' })['~standard'] },
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getPredictionsHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': 'string',
      'sortBy?': 'string',
      'order?': 'string',
    })['~standard'],
  },
  response: { '~standard': PredictionsSchema['~standard'] },
})

export const postPredictionsHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': PostPredictionsSchema['~standard'] },
  response: { '~standard': PredictionSchema['~standard'] },
})

export const optionsPredictionsHandler = defineHandler({
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getProfilesProfileIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  response: { '~standard': ProfileSchema['~standard'] },
})

export const optionsProfilesProfileIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchProfilesProfileIdHandler = defineHandler({
  param: { '~standard': type({ profileId: 'string' })['~standard'] },
  response: { '~standard': ProfileSchema['~standard'] },
})

export const getSecretsHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string', 'maxResults?': 'string' })['~standard'] },
  response: { '~standard': SecretsSchema['~standard'] },
})

export const postSecretsHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': PostSecretsSchema['~standard'] },
  response: { '~standard': SecretSchema['~standard'] },
})

export const optionsSecretsHandler = defineHandler({
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const deleteSecretsSecretIdHandler = defineHandler({
  param: { '~standard': type({ secretId: 'string' })['~standard'] },
  response: { '~standard': SecretSchema['~standard'] },
})

export const optionsSecretsSecretIdHandler = defineHandler({
  param: { '~standard': type({ secretId: 'string' })['~standard'] },
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchSecretsSecretIdHandler = defineHandler({
  param: { '~standard': type({ secretId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': PatchSecretIdSchema['~standard'] },
  response: { '~standard': SecretSchema['~standard'] },
})

export const postSignupHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': PostSignUpSchema['~standard'] },
  response: { '~standard': SignUpSchema['~standard'] },
})

export const optionsSignupHandler = defineHandler({
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getTransitionsHandler = defineHandler({
  query: {
    '~standard': type({
      'transitionType?': 'string',
      'nextToken?': 'string',
      'maxResults?': 'string',
    })['~standard'],
  },
  response: { '~standard': TransitionsSchema['~standard'] },
})

export const postTransitionsHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': PostTransitionsSchema['~standard'] },
  response: { '~standard': TransitionSchema['~standard'] },
})

export const optionsTransitionsHandler = defineHandler({
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getTransitionsTransitionIdHandler = defineHandler({
  param: { '~standard': type({ transitionId: 'string' })['~standard'] },
  response: { '~standard': TransitionSchema['~standard'] },
})

export const deleteTransitionsTransitionIdHandler = defineHandler({
  param: { '~standard': type({ transitionId: 'string' })['~standard'] },
  response: { '~standard': TransitionSchema['~standard'] },
})

export const optionsTransitionsTransitionIdHandler = defineHandler({
  param: { '~standard': type({ transitionId: 'string' })['~standard'] },
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchTransitionsTransitionIdHandler = defineHandler({
  param: { '~standard': type({ transitionId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': PatchTransitionIdSchema['~standard'] },
  response: { '~standard': TransitionSchema['~standard'] },
})

export const getTransitionsTransitionIdExecutionsHandler = defineHandler({
  param: { '~standard': type({ transitionId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'order?': 'string',
      'executionId?': 'string',
      'status?': 'string',
      'maxResults?': 'string',
      'sortBy?': 'string',
    })['~standard'],
  },
  response: { '~standard': TransitionExecutionsSchema['~standard'] },
})

export const postTransitionsTransitionIdExecutionsHandler = defineHandler({
  param: { '~standard': type({ transitionId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': PostTransitionExecutionSchema['~standard'] },
  response: { '~standard': TransitionExecutionSchema['~standard'] },
})

export const optionsTransitionsTransitionIdExecutionsHandler = defineHandler({
  param: { '~standard': type({ transitionId: 'string' })['~standard'] },
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getTransitionsTransitionIdExecutionsExecutionIdHandler = defineHandler({
  param: { '~standard': type({ transitionId: 'string', executionId: 'string' })['~standard'] },
  response: { '~standard': TransitionExecutionSchema['~standard'] },
})

export const optionsTransitionsTransitionIdExecutionsExecutionIdHandler = defineHandler({
  param: { '~standard': type({ transitionId: 'string', executionId: 'string' })['~standard'] },
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchTransitionsTransitionIdExecutionsExecutionIdHandler = defineHandler({
  param: { '~standard': type({ transitionId: 'string', executionId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': PatchTransistionExecutionIdSchema['~standard'] },
  response: { '~standard': TransitionExecutionSchema['~standard'] },
})

export const postTransitionsTransitionIdExecutionsExecutionIdHeartbeatsHandler = defineHandler({
  param: { '~standard': type({ transitionId: 'string', executionId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': PostHeartbeatsSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const optionsTransitionsTransitionIdExecutionsExecutionIdHeartbeatsHandler = defineHandler({
  param: { '~standard': type({ transitionId: 'string', executionId: 'string' })['~standard'] },
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getUsersHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string', 'maxResults?': 'string' })['~standard'] },
  response: { '~standard': UsersSchema['~standard'] },
})

export const postUsersHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': PostUsersSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const optionsUsersHandler = defineHandler({
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const deleteUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const optionsUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': PatchUserIdSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const getWorkflowsHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string', 'maxResults?': 'string' })['~standard'] },
  response: { '~standard': WorkflowsSchema['~standard'] },
})

export const postWorkflowsHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': PostWorkflowsSchema['~standard'] },
  response: { '~standard': WorkflowSchema['~standard'] },
})

export const optionsWorkflowsHandler = defineHandler({
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getWorkflowsWorkflowIdHandler = defineHandler({
  param: { '~standard': type({ workflowId: 'string' })['~standard'] },
  response: { '~standard': WorkflowSchema['~standard'] },
})

export const deleteWorkflowsWorkflowIdHandler = defineHandler({
  param: { '~standard': type({ workflowId: 'string' })['~standard'] },
  response: { '~standard': WorkflowSchema['~standard'] },
})

export const optionsWorkflowsWorkflowIdHandler = defineHandler({
  param: { '~standard': type({ workflowId: 'string' })['~standard'] },
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchWorkflowsWorkflowIdHandler = defineHandler({
  param: { '~standard': type({ workflowId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': PatchWorkflowIdSchema['~standard'] },
  response: { '~standard': WorkflowSchema['~standard'] },
})

export const getWorkflowsWorkflowIdExecutionsHandler = defineHandler({
  param: { '~standard': type({ workflowId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fromStartTime?': 'string',
      'toStartTime?': 'string',
      'nextToken?': 'string',
      'order?': 'string',
      'status?': 'string',
      'maxResults?': 'string',
      'sortBy?': 'string',
    })['~standard'],
  },
  response: { '~standard': WorkflowExecutionsSchema['~standard'] },
})

export const postWorkflowsWorkflowIdExecutionsHandler = defineHandler({
  param: { '~standard': type({ workflowId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': PostWorkflowExecutionsSchema['~standard'] },
  response: { '~standard': WorkflowExecutionSchema['~standard'] },
})

export const optionsWorkflowsWorkflowIdExecutionsHandler = defineHandler({
  param: { '~standard': type({ workflowId: 'string' })['~standard'] },
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getWorkflowsWorkflowIdExecutionsExecutionIdHandler = defineHandler({
  param: { '~standard': type({ executionId: 'string', workflowId: 'string' })['~standard'] },
  response: { '~standard': WorkflowExecutionSchema['~standard'] },
})

export const deleteWorkflowsWorkflowIdExecutionsExecutionIdHandler = defineHandler({
  param: { '~standard': type({ executionId: 'string', workflowId: 'string' })['~standard'] },
  response: { '~standard': WorkflowExecutionSchema['~standard'] },
})

export const optionsWorkflowsWorkflowIdExecutionsExecutionIdHandler = defineHandler({
  param: { '~standard': type({ executionId: 'string', workflowId: 'string' })['~standard'] },
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchWorkflowsWorkflowIdExecutionsExecutionIdHandler = defineHandler({
  param: { '~standard': type({ executionId: 'string', workflowId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': PatchWorkflowExecutionIdSchema['~standard'] },
  response: { '~standard': WorkflowExecutionSchema['~standard'] },
})
