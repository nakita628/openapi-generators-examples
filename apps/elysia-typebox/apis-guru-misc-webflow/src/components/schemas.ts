import { t } from 'elysia'

export const AppClientSchema = t.Object(
  {
    appClientId: t.String({ pattern: '^las:app-client:[a-z0-9-_]+$' }),
    callbackUrls: t.Union([
      t.Array(t.String({ pattern: '^http://localhost.*|^https://.*' })),
      t.Null(),
    ]),
    clientId: t.String(),
    clientSecret: t.Optional(t.String()),
    createdBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    createdTime: t.Union([
      t.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      t.Null(),
    ]),
    defaultLoginUrl: t.Union([t.String({ pattern: '^http://localhost.*|^https://.*' }), t.Null()]),
    description: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    hasSecret: t.Boolean(),
    loginUrls: t.Union([
      t.Array(t.String({ pattern: '^http://localhost.*|^https://.*' })),
      t.Null(),
    ]),
    logoutUrls: t.Union([
      t.Array(t.String({ pattern: '^http://localhost.*|^https://.*' })),
      t.Null(),
    ]),
    name: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    updatedBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    updatedTime: t.Union([
      t.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      t.Null(),
    ]),
  },
  { additionalProperties: false, title: 'appClient' },
)

export const AppClientsSchema = t.Object(
  {
    appClients: t.Array(
      t.Object(
        {
          appClientId: t.String({ pattern: '^las:app-client:[a-z0-9-_]+$' }),
          callbackUrls: t.Union([
            t.Array(t.String({ pattern: '^http://localhost.*|^https://.*' })),
            t.Null(),
          ]),
          clientId: t.String(),
          clientSecret: t.Optional(t.String()),
          createdBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          createdTime: t.Union([
            t.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            t.Null(),
          ]),
          defaultLoginUrl: t.Union([
            t.String({ pattern: '^http://localhost.*|^https://.*' }),
            t.Null(),
          ]),
          description: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          hasSecret: t.Boolean(),
          loginUrls: t.Union([
            t.Array(t.String({ pattern: '^http://localhost.*|^https://.*' })),
            t.Null(),
          ]),
          logoutUrls: t.Union([
            t.Array(t.String({ pattern: '^http://localhost.*|^https://.*' })),
            t.Null(),
          ]),
          name: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          updatedBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          updatedTime: t.Union([
            t.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            t.Null(),
          ]),
        },
        { additionalProperties: false },
      ),
    ),
    nextToken: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
  },
  { additionalProperties: false, title: 'appClients' },
)

export const AssetSchema = t.Object(
  {
    assetId: t.String({ pattern: '^las:asset:[a-f0-9]{32}$' }),
    content: t.Optional(t.String({ minLength: 1 })),
    contentMD5: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    createdBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    createdTime: t.Union([
      t.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      t.Null(),
    ]),
    description: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    name: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    updatedBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    updatedTime: t.Union([
      t.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      t.Null(),
    ]),
  },
  { additionalProperties: false, title: 'asset' },
)

export const AssetsSchema = t.Object(
  {
    assets: t.Array(
      t.Object(
        {
          assetId: t.String({ pattern: '^las:asset:[a-f0-9]{32}$' }),
          content: t.Optional(t.String({ minLength: 1 })),
          contentMD5: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          createdBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          createdTime: t.Union([
            t.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            t.Null(),
          ]),
          description: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          name: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          updatedBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          updatedTime: t.Union([
            t.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            t.Null(),
          ]),
        },
        { additionalProperties: false },
      ),
    ),
    nextToken: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
  },
  { additionalProperties: false, title: 'assets' },
)

export const DataBundleSchema = t.Object(
  {
    createdBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    createdTime: t.Union([
      t.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      t.Null(),
    ]),
    dataBundleId: t.String({ pattern: '^las:model-data-bundle:[a-f0-9]{32}$' }),
    datasets: t.Array(
      t.Object(
        {
          containsPersonallyIdentifiableInformation: t.Boolean(),
          createdBy: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
          createdTime: t.Optional(
            t.Union([
              t.String({
                pattern:
                  '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
              }),
              t.Null(),
            ]),
          ),
          datasetId: t.String({ pattern: '^las:dataset:[a-f0-9]{32}$' }),
          description: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          groundTruthSummary: t.Optional(t.Object({})),
          metadata: t.Optional(t.Union([t.Object({}), t.Null()])),
          name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
          numberOfDocuments: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          retentionInDays: t.Integer({ minimum: 0, maximum: 1825 }),
          storageLocation: t.Literal('EU'),
          updatedBy: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
          updatedTime: t.Optional(
            t.Union([
              t.String({
                pattern:
                  '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
              }),
              t.Null(),
            ]),
          ),
          version: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
        },
        { additionalProperties: false },
      ),
    ),
    description: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    modelId: t.String({ pattern: '^las:model:[a-z0-9-_]+$' }),
    name: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    retentionInDays: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    status: t.UnionEnum(['running', 'succeeded', 'failed'], { default: undefined }),
    summary: t.Union([t.Object({}), t.Null()]),
    updatedBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    updatedTime: t.Union([
      t.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      t.Null(),
    ]),
  },
  { additionalProperties: false, title: 'dataBundle' },
)

export const DataBundlesSchema = t.Object(
  {
    dataBundles: t.Array(
      t.Object(
        {
          createdBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          createdTime: t.Union([
            t.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            t.Null(),
          ]),
          dataBundleId: t.String({ pattern: '^las:model-data-bundle:[a-f0-9]{32}$' }),
          datasets: t.Array(
            t.Object(
              {
                containsPersonallyIdentifiableInformation: t.Boolean(),
                createdBy: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
                createdTime: t.Optional(
                  t.Union([
                    t.String({
                      pattern:
                        '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
                    }),
                    t.Null(),
                  ]),
                ),
                datasetId: t.String({ pattern: '^las:dataset:[a-f0-9]{32}$' }),
                description: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
                groundTruthSummary: t.Optional(t.Object({})),
                metadata: t.Optional(t.Union([t.Object({}), t.Null()])),
                name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
                numberOfDocuments: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
                retentionInDays: t.Integer({ minimum: 0, maximum: 1825 }),
                storageLocation: t.Literal('EU'),
                updatedBy: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
                updatedTime: t.Optional(
                  t.Union([
                    t.String({
                      pattern:
                        '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
                    }),
                    t.Null(),
                  ]),
                ),
                version: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
              },
              { additionalProperties: false },
            ),
          ),
          description: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          modelId: t.String({ pattern: '^las:model:[a-z0-9-_]+$' }),
          name: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          retentionInDays: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
          status: t.UnionEnum(['running', 'succeeded', 'failed'], { default: undefined }),
          summary: t.Union([t.Object({}), t.Null()]),
          updatedBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          updatedTime: t.Union([
            t.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            t.Null(),
          ]),
        },
        { additionalProperties: false },
      ),
    ),
    nextToken: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    status: t.Optional(
      t.Array(t.UnionEnum(['running', 'succeeded', 'failed'], { default: undefined })),
    ),
  },
  { additionalProperties: false, title: 'dataBundles' },
)

export const DatasetSchema = t.Object(
  {
    containsPersonallyIdentifiableInformation: t.Boolean(),
    createdBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    createdTime: t.Union([
      t.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      t.Null(),
    ]),
    datasetId: t.String({ pattern: '^las:dataset:[a-f0-9]{32}$' }),
    description: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    groundTruthSummary: t.Object({}),
    metadata: t.Union([t.Object({}), t.Null()]),
    name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    numberOfDocuments: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    retentionInDays: t.Integer({ minimum: 0, maximum: 1825 }),
    storageLocation: t.Literal('EU'),
    updatedBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    updatedTime: t.Union([
      t.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      t.Null(),
    ]),
    version: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  },
  { additionalProperties: false, title: 'dataset' },
)

export const DatasetsSchema = t.Object(
  {
    datasets: t.Array(
      t.Object(
        {
          containsPersonallyIdentifiableInformation: t.Boolean(),
          createdBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          createdTime: t.Union([
            t.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            t.Null(),
          ]),
          datasetId: t.String({ pattern: '^las:dataset:[a-f0-9]{32}$' }),
          description: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          groundTruthSummary: t.Object({}),
          metadata: t.Union([t.Object({}), t.Null()]),
          name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
          numberOfDocuments: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          retentionInDays: t.Integer({ minimum: 0, maximum: 1825 }),
          storageLocation: t.Literal('EU'),
          updatedBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          updatedTime: t.Union([
            t.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            t.Null(),
          ]),
          version: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
        },
        { additionalProperties: false },
      ),
    ),
    nextToken: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
  },
  { additionalProperties: false, title: 'datasets' },
)

export const DeploymentEnvironmentSchema = t.Object(
  {
    deploymentEnvironmentId: t.String({
      pattern: '^las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$',
    }),
    description: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    modelDeploymentUnits: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    name: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    organizationId: t.Union([t.String({ pattern: '^las:organization:[a-z0-9-_]+$' }), t.Null()]),
    status: t.UnionEnum(['available', 'unavailable'], { default: undefined }),
  },
  { additionalProperties: false, title: 'deploymentEnvironment' },
)

export const DeploymentEnvironmentsSchema = t.Object(
  {
    deploymentEnvironments: t.Array(
      t.Object(
        {
          deploymentEnvironmentId: t.String({
            pattern: '^las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$',
          }),
          description: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          modelDeploymentUnits: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          name: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          organizationId: t.Union([
            t.String({ pattern: '^las:organization:[a-z0-9-_]+$' }),
            t.Null(),
          ]),
          status: t.UnionEnum(['available', 'unavailable'], { default: undefined }),
        },
        { additionalProperties: false },
      ),
    ),
    nextToken: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
  },
  { additionalProperties: false, title: 'deploymentEnvironments' },
)

export const GroundTruthListSchema = t.Recursive((Self) =>
  t.Union([
    t.Array(
      t.Object(
        {
          label: t.String({ pattern: '^[0-9A-Za-z-_]+$', minLength: 1, maxLength: 36 }),
          value: t.Union([
            t.String({ minLength: 0, maxLength: 512 }),
            t.Unknown(),
            t.Boolean(),
            t.Number(),
            Self,
          ]),
        },
        { additionalProperties: false },
      ),
    ),
    t.Array(
      t.Array(
        t.Object(
          {
            label: t.String({ pattern: '^[0-9A-Za-z-_]+$', minLength: 1, maxLength: 36 }),
            value: t.Union([
              t.String({ minLength: 0, maxLength: 512 }),
              t.Unknown(),
              t.Boolean(),
              t.Number(),
              Self,
            ]),
          },
          { additionalProperties: false },
        ),
      ),
    ),
  ]),
)

export const DocumentSchema = t.Object(
  {
    consentId: t.Optional(t.String({ pattern: '^las:consent:[a-f0-9]{32}$' })),
    content: t.Optional(t.String({ minLength: 1 })),
    contentMD5: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    contentType: t.UnionEnum(['application/pdf', 'image/jpeg', 'image/png', 'image/tiff'], {
      default: undefined,
    }),
    createdBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    createdTime: t.Union([
      t.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      t.Null(),
    ]),
    datasetId: t.Optional(t.String({ pattern: '^las:dataset:[a-f0-9]{32}$' })),
    description: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    documentId: t.String({ pattern: '^las:document:[a-f0-9]{32}$' }),
    groundTruth: t.Optional(
      t.Array(
        t.Object(
          {
            label: t.String({ pattern: '^[0-9A-Za-z-_]+$', minLength: 1, maxLength: 36 }),
            value: t.Union([
              t.Union([t.String({ minLength: 0, maxLength: 512 }), t.Null()]),
              t.Union([t.Boolean(), t.Null()]),
              t.Union([t.Number(), t.Null()]),
              GroundTruthListSchema,
            ]),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    metadata: t.Union([t.Object({}), t.Null()]),
    name: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    retentionInDays: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
    updatedBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    updatedTime: t.Union([
      t.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      t.Null(),
    ]),
  },
  { additionalProperties: false, title: 'document' },
)

export const DocumentsSchema = t.Object(
  {
    consentId: t.Optional(t.Array(t.String({ pattern: '^las:consent:[a-f0-9]{32}$' }))),
    datasetId: t.Optional(t.Array(t.String({ pattern: '^las:dataset:[a-f0-9]{32}$' }))),
    documents: t.Array(
      t.Object(
        {
          consentId: t.Optional(t.String({ pattern: '^las:consent:[a-f0-9]{32}$' })),
          content: t.Optional(t.String({ minLength: 1 })),
          contentMD5: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          contentType: t.UnionEnum(['application/pdf', 'image/jpeg', 'image/png', 'image/tiff'], {
            default: undefined,
          }),
          createdBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          createdTime: t.Union([
            t.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            t.Null(),
          ]),
          datasetId: t.Optional(t.String({ pattern: '^las:dataset:[a-f0-9]{32}$' })),
          description: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          documentId: t.String({ pattern: '^las:document:[a-f0-9]{32}$' }),
          groundTruth: t.Optional(
            t.Array(
              t.Object(
                {
                  label: t.String({ pattern: '^[0-9A-Za-z-_]+$', minLength: 1, maxLength: 36 }),
                  value: t.Union([
                    t.Union([t.String({ minLength: 0, maxLength: 512 }), t.Null()]),
                    t.Union([t.Boolean(), t.Null()]),
                    t.Union([t.Number(), t.Null()]),
                    GroundTruthListSchema,
                  ]),
                },
                { additionalProperties: false },
              ),
            ),
          ),
          metadata: t.Union([t.Object({}), t.Null()]),
          name: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          retentionInDays: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
          updatedBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          updatedTime: t.Union([
            t.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            t.Null(),
          ]),
        },
        { additionalProperties: false },
      ),
    ),
    nextToken: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    order: t.Optional(t.UnionEnum(['ascending', 'descending'], { default: undefined })),
    sortBy: t.Optional(t.Literal('createdTime')),
  },
  { additionalProperties: false, title: 'documents' },
)

export const EmptySchema = t.Object({}, { title: 'Empty Schema' })

export const ErrorSchema = t.Object({ message: t.Optional(t.String()) }, { title: 'Error Schema' })

export const LogSchema = t.Object(
  {
    events: t.Optional(t.Array(t.Object({}))),
    logId: t.String({ pattern: '^las:log:[a-f0-9]{32}$' }),
    startTime: t.Union([
      t.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      t.Null(),
    ]),
    transitionExecutionId: t.Union([
      t.String({ pattern: '^las:transition-execution:[a-f0-9]{32}$' }),
      t.Null(),
    ]),
    transitionId: t.Union([
      t.Union([
        t.String({ pattern: '^las:transition:[a-f0-9]{32}$' }),
        t.String({ pattern: '^las:transition:commons-[0-9A-Za-z-]+$' }),
      ]),
      t.Null(),
    ]),
    workflowExecutionId: t.Union([
      t.String({ pattern: '^las:workflow-execution:[a-f0-9]{32}$' }),
      t.Null(),
    ]),
    workflowId: t.Union([t.String({ pattern: '^las:workflow:[a-f0-9]{32}$' }), t.Null()]),
  },
  { additionalProperties: false, title: 'log' },
)

export const LogsSchema = t.Object(
  {
    logs: t.Array(
      t.Object(
        {
          events: t.Optional(t.Array(t.Object({}))),
          logId: t.String({ pattern: '^las:log:[a-f0-9]{32}$' }),
          startTime: t.Union([
            t.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            t.Null(),
          ]),
          transitionExecutionId: t.Union([
            t.String({ pattern: '^las:transition-execution:[a-f0-9]{32}$' }),
            t.Null(),
          ]),
          transitionId: t.Union([
            t.Union([
              t.String({ pattern: '^las:transition:[a-f0-9]{32}$' }),
              t.String({ pattern: '^las:transition:commons-[0-9A-Za-z-]+$' }),
            ]),
            t.Null(),
          ]),
          workflowExecutionId: t.Union([
            t.String({ pattern: '^las:workflow-execution:[a-f0-9]{32}$' }),
            t.Null(),
          ]),
          workflowId: t.Union([t.String({ pattern: '^las:workflow:[a-f0-9]{32}$' }), t.Null()]),
        },
        { additionalProperties: false },
      ),
    ),
    nextToken: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    order: t.Optional(t.UnionEnum(['ascending', 'descending'], { default: undefined })),
    transitionExecutionId: t.Optional(
      t.String({ pattern: '^las:transition-execution:[a-f0-9]{32}$' }),
    ),
    transitionId: t.Optional(
      t.Union([
        t.String({ pattern: '^las:transition:[a-f0-9]{32}$' }),
        t.String({ pattern: '^las:transition:commons-[0-9A-Za-z-]+$' }),
      ]),
    ),
    workflowExecutionId: t.Optional(t.String({ pattern: '^las:workflow-execution:[a-f0-9]{32}$' })),
    workflowId: t.Optional(t.String({ pattern: '^las:workflow:[a-f0-9]{32}$' })),
  },
  { additionalProperties: false, title: 'logs' },
)

export const ModelSchema = t.Object(
  {
    createdBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    createdTime: t.Union([
      t.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      t.Null(),
    ]),
    description: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    fieldConfig: t.Union([
      t.Record(
        t.String(),
        t.Union([
          t.Object({
            description: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
            enum: t.Optional(
              t.Array(
                t.String({
                  pattern: '^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\\-./:;<=>?@\\[\\]\\^_`{|}~ ]+$',
                  minLength: 1,
                  maxLength: 512,
                }),
                { minItems: 1, maxItems: 500, uniqueItems: true },
              ),
            ),
            maxLength: t.Optional(t.Integer({ minimum: 1, maximum: 512 })),
            type: t.UnionEnum(['amount', 'date', 'digits', 'enum', 'numeric', 'string'], {
              default: undefined,
            }),
          }),
          t.Object({
            fields: t.Record(
              t.String(),
              t.Object({
                description: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
                enum: t.Optional(
                  t.Array(
                    t.String({
                      pattern: '^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\\-./:;<=>?@\\[\\]\\^_`{|}~ ]+$',
                      minLength: 1,
                      maxLength: 512,
                    }),
                    { minItems: 1, maxItems: 500, uniqueItems: true },
                  ),
                ),
                maxLength: t.Optional(t.Integer({ minimum: 1, maximum: 512 })),
                type: t.UnionEnum(['amount', 'date', 'digits', 'enum', 'numeric', 'string'], {
                  default: undefined,
                }),
              }),
            ),
            type: t.Literal('lines'),
          }),
        ]),
      ),
      t.Null(),
    ]),
    height: t.Integer({ minimum: 97, maximum: 1921 }),
    metadata: t.Union([t.Object({}), t.Null()]),
    modelId: t.String({ pattern: '^las:model:[a-z0-9-_]+$' }),
    name: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    numberOfDataBundles: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    numberOfRunningTrainings: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    organizationId: t.String({ pattern: '^las:organization:[a-z0-9-_]+$' }),
    postprocessConfig: t.Optional(
      t.Union([
        t.Object({ strategy: t.Literal('BEST_FIRST') }, { additionalProperties: false }),
        t.Object(
          {
            parameters: t.Object({
              collapse: t.Optional(t.Boolean()),
              n: t.Integer({ minimum: 1, maximum: 3 }),
            }),
            strategy: t.Literal('BEST_N_PAGES'),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    preprocessConfig: t.Object(
      {
        autoRotate: t.Boolean(),
        imageQuality: t.UnionEnum(['LOW', 'HIGH'], { default: undefined }),
        maxPages: t.Integer({ minimum: 1, maximum: 3 }),
      },
      { additionalProperties: false },
    ),
    status: t.UnionEnum(['active', 'inactive'], { default: undefined }),
    trainingId: t.Union([t.String({ pattern: '^las:model-training:[a-f0-9]{32}$' }), t.Null()]),
    updatedBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    updatedTime: t.Union([
      t.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      t.Null(),
    ]),
    width: t.Integer({ minimum: 97, maximum: 1921 }),
  },
  { additionalProperties: false, title: 'model' },
)

export const ModelsSchema = t.Object(
  {
    models: t.Array(
      t.Object(
        {
          createdBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          createdTime: t.Union([
            t.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            t.Null(),
          ]),
          description: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          fieldConfig: t.Union([
            t.Record(
              t.String(),
              t.Union([
                t.Object({
                  description: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
                  enum: t.Optional(
                    t.Array(
                      t.String({
                        pattern: '^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\\-./:;<=>?@\\[\\]\\^_`{|}~ ]+$',
                        minLength: 1,
                        maxLength: 512,
                      }),
                      { minItems: 1, maxItems: 500, uniqueItems: true },
                    ),
                  ),
                  maxLength: t.Optional(t.Integer({ minimum: 1, maximum: 512 })),
                  type: t.UnionEnum(['amount', 'date', 'digits', 'enum', 'numeric', 'string'], {
                    default: undefined,
                  }),
                }),
                t.Object({
                  fields: t.Record(
                    t.String(),
                    t.Object({
                      description: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
                      enum: t.Optional(
                        t.Array(
                          t.String({
                            pattern: '^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\\-./:;<=>?@\\[\\]\\^_`{|}~ ]+$',
                            minLength: 1,
                            maxLength: 512,
                          }),
                          { minItems: 1, maxItems: 500, uniqueItems: true },
                        ),
                      ),
                      maxLength: t.Optional(t.Integer({ minimum: 1, maximum: 512 })),
                      type: t.UnionEnum(['amount', 'date', 'digits', 'enum', 'numeric', 'string'], {
                        default: undefined,
                      }),
                    }),
                  ),
                  type: t.Literal('lines'),
                }),
              ]),
            ),
            t.Null(),
          ]),
          height: t.Integer({ minimum: 97, maximum: 1921 }),
          metadata: t.Union([t.Object({}), t.Null()]),
          modelId: t.String({ pattern: '^las:model:[a-z0-9-_]+$' }),
          name: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          numberOfDataBundles: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          numberOfRunningTrainings: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          organizationId: t.String({ pattern: '^las:organization:[a-z0-9-_]+$' }),
          postprocessConfig: t.Optional(
            t.Union([
              t.Object({ strategy: t.Literal('BEST_FIRST') }, { additionalProperties: false }),
              t.Object(
                {
                  parameters: t.Object({
                    collapse: t.Optional(t.Boolean()),
                    n: t.Integer({ minimum: 1, maximum: 3 }),
                  }),
                  strategy: t.Literal('BEST_N_PAGES'),
                },
                { additionalProperties: false },
              ),
            ]),
          ),
          preprocessConfig: t.Object(
            {
              autoRotate: t.Boolean(),
              imageQuality: t.UnionEnum(['LOW', 'HIGH'], { default: undefined }),
              maxPages: t.Integer({ minimum: 1, maximum: 3 }),
            },
            { additionalProperties: false },
          ),
          status: t.UnionEnum(['active', 'inactive'], { default: undefined }),
          trainingId: t.Union([
            t.String({ pattern: '^las:model-training:[a-f0-9]{32}$' }),
            t.Null(),
          ]),
          updatedBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          updatedTime: t.Union([
            t.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            t.Null(),
          ]),
          width: t.Integer({ minimum: 97, maximum: 1921 }),
        },
        { additionalProperties: false },
      ),
    ),
    nextToken: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
  },
  { additionalProperties: false, title: 'models' },
)

export const OrganizationSchema = t.Object(
  {
    clientId: t.Optional(t.Union([t.String({ pattern: '^[0-9a-z]+$' }), t.Null()])),
    deploymentsAllowed: t.Optional(t.Object({})),
    deploymentsCreated: t.Optional(t.Object({})),
    description: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    documentRetentionInDays: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
    monthlyNumberOfActiveModelsUsed: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    monthlyNumberOfDataBundlesAllowed: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    monthlyNumberOfDataBundlesCreated: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    monthlyNumberOfDocumentsAllowed: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    monthlyNumberOfDocumentsCreated: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    monthlyNumberOfFieldPredictionsUsed: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    monthlyNumberOfGpuHoursUsed: t.Number({ minimum: 0 }),
    monthlyNumberOfModelDeploymentUnitsUsed: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    ),
    monthlyNumberOfPredictionsAllowed: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    monthlyNumberOfPredictionsCreated: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    monthlyNumberOfTrainingsAllowed: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    monthlyNumberOfTrainingsCreated: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    monthlyNumberOfTransitionExecutionsAllowed: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
    }),
    monthlyNumberOfTransitionExecutionsCreated: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
    }),
    monthlyNumberOfWorkflowExecutionsAllowed: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    monthlyNumberOfWorkflowExecutionsCreated: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    monthlyUsageSummary: t.Object({}),
    name: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    numberOfAppClientsAllowed: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    numberOfAppClientsCreated: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    numberOfAssetsAllowed: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    numberOfAssetsCreated: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    numberOfDatasetsAllowed: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    numberOfDatasetsCreated: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    numberOfModelsAllowed: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    numberOfModelsCreated: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    numberOfSecretsAllowed: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    numberOfSecretsCreated: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    numberOfTransitionsAllowed: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    numberOfTransitionsCreated: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    numberOfUsersAllowed: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    numberOfUsersCreated: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    numberOfWorkflowsAllowed: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    numberOfWorkflowsCreated: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    organizationId: t.String({ pattern: '^las:organization:[a-z0-9-_]+$' }),
    paymentMethodId: t.Union([
      t.String({ pattern: '^las:payment-method:[a-f0-9]{32}$' }),
      t.Null(),
    ]),
    planId: t.Union([
      t.String({
        pattern: '^(|las:organization:[a-z0-9-_]+/)las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$',
      }),
      t.Null(),
    ]),
    updatedBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    updatedTime: t.Union([
      t.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      t.Null(),
    ]),
  },
  { additionalProperties: false, title: 'organization' },
)

export const OrganizationsSchema = t.Object(
  {
    nextToken: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    organizations: t.Array(
      t.Object(
        {
          clientId: t.Optional(t.Union([t.String({ pattern: '^[0-9a-z]+$' }), t.Null()])),
          deploymentsAllowed: t.Optional(t.Object({})),
          deploymentsCreated: t.Optional(t.Object({})),
          description: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          documentRetentionInDays: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
          monthlyNumberOfActiveModelsUsed: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          monthlyNumberOfDataBundlesAllowed: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          monthlyNumberOfDataBundlesCreated: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          monthlyNumberOfDocumentsAllowed: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          monthlyNumberOfDocumentsCreated: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          monthlyNumberOfFieldPredictionsUsed: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          monthlyNumberOfGpuHoursUsed: t.Number({ minimum: 0 }),
          monthlyNumberOfModelDeploymentUnitsUsed: t.Optional(
            t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          ),
          monthlyNumberOfPredictionsAllowed: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          monthlyNumberOfPredictionsCreated: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          monthlyNumberOfTrainingsAllowed: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          monthlyNumberOfTrainingsCreated: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          monthlyNumberOfTransitionExecutionsAllowed: t.Integer({
            minimum: 0,
            maximum: 9007199254740991,
          }),
          monthlyNumberOfTransitionExecutionsCreated: t.Integer({
            minimum: 0,
            maximum: 9007199254740991,
          }),
          monthlyNumberOfWorkflowExecutionsAllowed: t.Integer({
            minimum: 0,
            maximum: 9007199254740991,
          }),
          monthlyNumberOfWorkflowExecutionsCreated: t.Integer({
            minimum: 0,
            maximum: 9007199254740991,
          }),
          monthlyUsageSummary: t.Object({}),
          name: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          numberOfAppClientsAllowed: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          numberOfAppClientsCreated: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          numberOfAssetsAllowed: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          numberOfAssetsCreated: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          numberOfDatasetsAllowed: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
          numberOfDatasetsCreated: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
          numberOfModelsAllowed: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          numberOfModelsCreated: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          numberOfSecretsAllowed: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          numberOfSecretsCreated: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          numberOfTransitionsAllowed: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          numberOfTransitionsCreated: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          numberOfUsersAllowed: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          numberOfUsersCreated: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          numberOfWorkflowsAllowed: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          numberOfWorkflowsCreated: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          organizationId: t.String({ pattern: '^las:organization:[a-z0-9-_]+$' }),
          paymentMethodId: t.Union([
            t.String({ pattern: '^las:payment-method:[a-f0-9]{32}$' }),
            t.Null(),
          ]),
          planId: t.Union([
            t.String({
              pattern:
                '^(|las:organization:[a-z0-9-_]+/)las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$',
            }),
            t.Null(),
          ]),
          updatedBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          updatedTime: t.Union([
            t.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            t.Null(),
          ]),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false, title: 'organizations' },
)

export const PatchAppClientIdSchema = t.Object(
  {
    defaultLoginUrl: t.Optional(t.String({ pattern: '^http://localhost.*|^https://.*' })),
    description: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    loginUrls: t.Optional(t.Array(t.String({ pattern: '^http://localhost.*|^https://.*' }))),
    name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
  },
  { minProperties: 1, additionalProperties: false, title: 'PATCH /appClients/{appClientId}' },
)

export const PatchAssetIdSchema = t.Object(
  {
    content: t.Optional(t.String({ minLength: 1 })),
    description: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
  },
  { minProperties: 1, additionalProperties: false, title: 'PATCH /assets/assetId' },
)

export const PatchDataBundleIdSchema = t.Object(
  {
    description: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
  },
  {
    minProperties: 1,
    additionalProperties: false,
    title: 'PATCH /models/{modelId}/dataBundles/{dataBundleId}',
  },
)

export const PatchDatasetIdSchema = t.Object(
  {
    containsPersonallyIdentifiableInformation: t.Optional(t.Boolean()),
    description: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    metadata: t.Optional(t.Object({})),
    name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    retentionInDays: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  },
  { minProperties: 1, additionalProperties: false, title: 'PATCH /datasets/{datasetId}' },
)

export const PatchDocumentIdSchema = t.Object(
  {
    datasetId: t.Optional(t.String({ pattern: '^las:dataset:[a-f0-9]{32}$' })),
    description: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    groundTruth: t.Optional(
      t.Union([
        t.Array(
          t.Object(
            {
              label: t.String({ pattern: '^[0-9A-Za-z-_]+$', minLength: 1, maxLength: 36 }),
              value: t.Union([
                t.Union([t.String({ minLength: 0, maxLength: 512 }), t.Null()]),
                t.Union([t.Boolean(), t.Null()]),
                t.Union([t.Number(), t.Null()]),
                GroundTruthListSchema,
              ]),
            },
            { additionalProperties: false },
          ),
        ),
        t.Null(),
      ]),
    ),
    metadata: t.Optional(t.Object({})),
    name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    retentionInDays: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  },
  { minProperties: 1, additionalProperties: false, title: 'PATCH /documents/{documentId}' },
)

export const PatchModelIdSchema = t.Object(
  {
    description: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    fieldConfig: t.Optional(
      t.Record(
        t.String(),
        t.Union([
          t.Object({
            description: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
            enum: t.Optional(
              t.Array(
                t.String({
                  pattern: '^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\\-./:;<=>?@\\[\\]\\^_`{|}~ ]+$',
                  minLength: 1,
                  maxLength: 512,
                }),
                { minItems: 1, maxItems: 500, uniqueItems: true },
              ),
            ),
            maxLength: t.Optional(t.Integer({ minimum: 1, maximum: 512 })),
            type: t.UnionEnum(['amount', 'date', 'digits', 'enum', 'numeric', 'string'], {
              default: undefined,
            }),
          }),
          t.Object({
            fields: t.Record(
              t.String(),
              t.Object({
                description: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
                enum: t.Optional(
                  t.Array(
                    t.String({
                      pattern: '^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\\-./:;<=>?@\\[\\]\\^_`{|}~ ]+$',
                      minLength: 1,
                      maxLength: 512,
                    }),
                    { minItems: 1, maxItems: 500, uniqueItems: true },
                  ),
                ),
                maxLength: t.Optional(t.Integer({ minimum: 1, maximum: 512 })),
                type: t.UnionEnum(['amount', 'date', 'digits', 'enum', 'numeric', 'string'], {
                  default: undefined,
                }),
              }),
            ),
            type: t.Literal('lines'),
          }),
        ]),
      ),
    ),
    height: t.Optional(t.Integer({ minimum: 97, maximum: 1921 })),
    metadata: t.Optional(t.Object({})),
    name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    postprocessConfig: t.Optional(
      t.Union([
        t.Object({ strategy: t.Literal('BEST_FIRST') }, { additionalProperties: false }),
        t.Object(
          {
            parameters: t.Object({
              collapse: t.Optional(t.Boolean()),
              n: t.Integer({ minimum: 1, maximum: 3 }),
            }),
            strategy: t.Literal('BEST_N_PAGES'),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    preprocessConfig: t.Optional(
      t.Object(
        {
          autoRotate: t.Boolean(),
          imageQuality: t.UnionEnum(['LOW', 'HIGH'], { default: undefined }),
          maxPages: t.Integer({ minimum: 1, maximum: 3 }),
        },
        { additionalProperties: false },
      ),
    ),
    trainingId: t.Optional(
      t.Union([t.String({ pattern: '^las:model-training:[a-f0-9]{32}$' }), t.Null()]),
    ),
    width: t.Optional(t.Integer({ minimum: 97, maximum: 1921 })),
  },
  { minProperties: 1, additionalProperties: false, title: 'PATCH /models/modelId' },
)

export const PatchOrganizationIdSchema = t.Object(
  {
    description: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    paymentMethodId: t.Optional(t.String({ pattern: '^las:payment-method:[a-f0-9]{32}$' })),
    planId: t.Optional(
      t.String({
        pattern: '^(|las:organization:[a-z0-9-_]+/)las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$',
      }),
    ),
  },
  { minProperties: 1, additionalProperties: false, title: 'PATCH /organizations/organizationId' },
)

export const PatchPaymentMethodIdSchema = t.Object(
  {
    description: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    stripeSetupIntentSecret: t.Optional(t.String({ minLength: 1 })),
  },
  {
    minProperties: 1,
    additionalProperties: false,
    title: 'PATCH /paymentMethods/{paymentMethodId}',
  },
)

export const PatchSecretIdSchema = t.Object(
  {
    data: t.Optional(t.Object({})),
    description: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
  },
  { minProperties: 1, additionalProperties: false, title: 'PATCH /secrets/{secretId}' },
)

export const PatchTrainingIdSchema = t.Object(
  {
    deploymentEnvironmentId: t.Optional(
      t.Union([
        t.String({
          pattern:
            '^(|las:organization:[a-z0-9-_]+/)las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$',
        }),
        t.Null(),
      ]),
    ),
    description: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    metadata: t.Optional(t.Object({})),
    name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    status: t.Optional(t.Literal('cancelled')),
  },
  {
    minProperties: 1,
    additionalProperties: false,
    title: 'PATCH /models/{modelId}/trainings/{trainingId}',
  },
)

export const PatchTransistionExecutionIdSchema = t.Union(
  [
    t.Object({ status: t.Optional(t.Literal('succeeded')) }),
    t.Object({
      status: t.Optional(t.UnionEnum(['failed', 'rejected', 'retry'], { default: undefined })),
    }),
  ],
  { title: 'PATCH transitions/{transitionId}/executions/{executionId}' },
)

export const PatchTransitionIdSchema = t.Object(
  {
    assets: t.Optional(
      t.Object(
        { jsRemoteComponent: t.Optional(t.String({ pattern: '^las:asset:[a-f0-9]{32}$' })) },
        { additionalProperties: t.String({ pattern: '^las:asset:[a-f0-9]{32}$' }) },
      ),
    ),
    description: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    environment: t.Optional(t.Record(t.String(), t.String())),
    environmentSecrets: t.Optional(t.Array(t.String({ pattern: '^las:secret:[a-f0-9]{32}$' }))),
    inputJsonSchema: t.Optional(t.Object({})),
    name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    outputJsonSchema: t.Optional(t.Object({})),
    parameters: t.Optional(
      t.Union([
        t.Object(
          {
            cpu: t.Optional(t.UnionEnum([256, 512, 1024], { default: undefined })),
            environment: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
            environmentSecrets: t.Optional(
              t.Union([t.Array(t.String({ pattern: '^las:secret:[a-f0-9]{32}$' })), t.Null()]),
            ),
            imageUrl: t.Optional(t.String()),
            memory: t.Optional(t.UnionEnum([512, 1024, 2048, 4096, 8192], { default: undefined })),
            secretId: t.Optional(
              t.Union([t.String({ pattern: '^las:secret:[a-f0-9]{32}$' }), t.Null()]),
            ),
          },
          { additionalProperties: false },
        ),
        t.Object(
          {
            assets: t.Optional(
              t.Object(
                {
                  jsRemoteComponent: t.Optional(t.String({ pattern: '^las:asset:[a-f0-9]{32}$' })),
                },
                { additionalProperties: t.String({ pattern: '^las:asset:[a-f0-9]{32}$' }) },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
  },
  { minProperties: 1, additionalProperties: false, title: 'PATCH /transitions/{transitionId}' },
)

export const PatchUserIdSchema = t.Object(
  {
    avatar: t.Optional(t.Union([t.String({ maxLength: 131072 }), t.Null()])),
    metadata: t.Optional(t.Object({})),
    name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
  },
  { minProperties: 1, additionalProperties: false, title: 'PATCH /users/{userId}' },
)

export const PatchWorkflowExecutionIdSchema = t.Object(
  {
    nextTransitionId: t.Union([
      t.String({ pattern: '^las:transition:[a-f0-9]{32}$' }),
      t.String({ pattern: '^las:transition:commons-[0-9A-Za-z-]+$' }),
    ]),
  },
  { additionalProperties: false, title: 'PATCH workflows/{workflowId}/executions/{executionId}' },
)

export const PatchWorkflowIdSchema = t.Object(
  {
    completedConfig: t.Optional(
      t.Object(
        {
          environment: t.Optional(t.Record(t.String(), t.String())),
          environmentSecrets: t.Optional(
            t.Array(t.String({ pattern: '^las:secret:[a-f0-9]{32}$' })),
          ),
          imageUrl: t.String(),
          secretId: t.Optional(t.String({ pattern: '^las:secret:[a-f0-9]{32}$' })),
        },
        { additionalProperties: false },
      ),
    ),
    description: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    errorConfig: t.Optional(
      t.Object(
        {
          email: t.Optional(
            t.String({
              pattern: '^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\\.)+[A-Za-z]{2,}$',
            }),
          ),
          manualRetry: t.Optional(t.Boolean()),
        },
        { additionalProperties: false },
      ),
    ),
    name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
  },
  { minProperties: 1, additionalProperties: false, title: 'PATCH /workflows/{workflowId}' },
)

export const PaymentMethodSchema = t.Object(
  {
    createdBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    createdTime: t.Union([
      t.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      t.Null(),
    ]),
    description: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    details: t.Union([t.Object({}), t.Null()]),
    name: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    paymentMethodId: t.String({ pattern: '^las:payment-method:[a-f0-9]{32}$' }),
    stripePublishableKey: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    stripeSetupIntentSecret: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    updatedBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    updatedTime: t.Union([
      t.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      t.Null(),
    ]),
  },
  { additionalProperties: false, title: 'payment_method' },
)

export const PaymentMethodsSchema = t.Object(
  {
    nextToken: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    paymentMethods: t.Array(
      t.Object(
        {
          createdBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          createdTime: t.Union([
            t.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            t.Null(),
          ]),
          description: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          details: t.Union([t.Object({}), t.Null()]),
          name: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          paymentMethodId: t.String({ pattern: '^las:payment-method:[a-f0-9]{32}$' }),
          stripePublishableKey: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
          stripeSetupIntentSecret: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
          updatedBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          updatedTime: t.Union([
            t.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            t.Null(),
          ]),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false, title: 'payment_methods' },
)

export const PlanSchema = t.Object(
  {
    activeModels: t.Optional(t.Union([t.Object({}), t.Null()])),
    available: t.Boolean(),
    currency: t.UnionEnum(['USD', 'EUR', 'NOK'], { default: undefined }),
    description: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    fieldPredictions: t.Optional(t.Union([t.Object({}), t.Null()])),
    gpuHours: t.Optional(t.Union([t.Object({}), t.Null()])),
    latest: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
    license: t.Optional(t.Union([t.Object({}), t.Null()])),
    modelDeploymentUnits: t.Optional(t.Union([t.Object({}), t.Null()])),
    name: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    organizationId: t.Union([t.String({ pattern: '^las:organization:[a-z0-9-_]+$' }), t.Null()]),
    planId: t.String({ pattern: '^las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$' }),
  },
  { additionalProperties: false, title: 'plan' },
)

export const PlansSchema = t.Object(
  {
    nextToken: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    plans: t.Array(
      t.Object(
        {
          activeModels: t.Optional(t.Union([t.Object({}), t.Null()])),
          available: t.Boolean(),
          currency: t.UnionEnum(['USD', 'EUR', 'NOK'], { default: undefined }),
          description: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
          fieldPredictions: t.Optional(t.Union([t.Object({}), t.Null()])),
          gpuHours: t.Optional(t.Union([t.Object({}), t.Null()])),
          latest: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
          license: t.Optional(t.Union([t.Object({}), t.Null()])),
          modelDeploymentUnits: t.Optional(t.Union([t.Object({}), t.Null()])),
          name: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          organizationId: t.Union([
            t.String({ pattern: '^las:organization:[a-z0-9-_]+$' }),
            t.Null(),
          ]),
          planId: t.String({ pattern: '^las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$' }),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false, title: 'plans' },
)

export const PostAppClientsSchema = t.Object(
  {
    callbackUrls: t.Optional(t.Array(t.String({ pattern: '^http://localhost.*|^https://.*' }))),
    defaultLoginUrl: t.Optional(t.String({ pattern: '^http://localhost.*|^https://.*' })),
    description: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    generateSecret: t.Optional(t.Boolean({ default: true })),
    loginUrls: t.Optional(t.Array(t.String({ pattern: '^http://localhost.*|^https://.*' }))),
    logoutUrls: t.Optional(t.Array(t.String({ pattern: '^http://localhost.*|^https://.*' }))),
    name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
  },
  { additionalProperties: false, title: 'POST /appClients' },
)

export const PostAssetsSchema = t.Object(
  {
    content: t.String({ minLength: 1, maxLength: 6250000 }),
    description: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
  },
  { additionalProperties: false, title: 'POST /assets' },
)

export const PostDataBundlesSchema = t.Object(
  {
    datasetIds: t.Optional(
      t.Array(t.String({ pattern: '^las:dataset:[a-f0-9]{32}$' }), { minItems: 1 }),
    ),
    description: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
  },
  { additionalProperties: false, title: 'POST /models/{modelId}/dataBundles' },
)

export const PostDatasetsSchema = t.Object(
  {
    containsPersonallyIdentifiableInformation: t.Optional(t.Boolean()),
    description: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    metadata: t.Optional(t.Object({})),
    name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    retentionInDays: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  },
  { additionalProperties: false, title: 'POST /datasets' },
)

export const PostDocumentsSchema = t.Object(
  {
    consentId: t.Optional(t.String({ pattern: '^las:consent:[a-f0-9]{32}$' })),
    content: t.String({ minLength: 1, maxLength: 6250000 }),
    contentType: t.Union([
      t.UnionEnum(['application/pdf', 'image/jpeg', 'image/png', 'image/tiff'], {
        default: undefined,
      }),
      t.Null(),
    ]),
    datasetId: t.Optional(t.String({ pattern: '^las:dataset:[a-f0-9]{32}$' })),
    description: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    groundTruth: t.Optional(
      t.Array(
        t.Object(
          {
            label: t.String({ pattern: '^[0-9A-Za-z-_]+$', minLength: 1, maxLength: 36 }),
            value: t.Union([
              t.Union([t.String({ minLength: 0, maxLength: 512 }), t.Null()]),
              t.Union([t.Boolean(), t.Null()]),
              t.Union([t.Number(), t.Null()]),
              GroundTruthListSchema,
            ]),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    metadata: t.Optional(t.Object({})),
    name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    retentionInDays: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  },
  { additionalProperties: false, title: 'POST /documents' },
)

export const PostHeartbeatsSchema = t.Object(
  {},
  { title: 'POST /transitions/{transitionId}/executions/{executionId}/heartbeats' },
)

export const PostModelsSchema = t.Object(
  {
    description: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    fieldConfig: t.Record(
      t.String(),
      t.Union([
        t.Object({
          description: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
          enum: t.Optional(
            t.Array(
              t.String({
                pattern: '^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\\-./:;<=>?@\\[\\]\\^_`{|}~ ]+$',
                minLength: 1,
                maxLength: 512,
              }),
              { minItems: 1, maxItems: 500, uniqueItems: true },
            ),
          ),
          maxLength: t.Optional(t.Integer({ minimum: 1, maximum: 512 })),
          type: t.UnionEnum(['amount', 'date', 'digits', 'enum', 'numeric', 'string'], {
            default: undefined,
          }),
        }),
        t.Object({
          fields: t.Record(
            t.String(),
            t.Object({
              description: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
              enum: t.Optional(
                t.Array(
                  t.String({
                    pattern: '^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\\-./:;<=>?@\\[\\]\\^_`{|}~ ]+$',
                    minLength: 1,
                    maxLength: 512,
                  }),
                  { minItems: 1, maxItems: 500, uniqueItems: true },
                ),
              ),
              maxLength: t.Optional(t.Integer({ minimum: 1, maximum: 512 })),
              type: t.UnionEnum(['amount', 'date', 'digits', 'enum', 'numeric', 'string'], {
                default: undefined,
              }),
            }),
          ),
          type: t.Literal('lines'),
        }),
      ]),
    ),
    height: t.Optional(t.Integer({ minimum: 97, maximum: 1921 })),
    metadata: t.Optional(t.Object({})),
    name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    postprocessConfig: t.Optional(
      t.Union([
        t.Object({ strategy: t.Literal('BEST_FIRST') }, { additionalProperties: false }),
        t.Object(
          {
            parameters: t.Object({
              collapse: t.Optional(t.Boolean()),
              n: t.Integer({ minimum: 1, maximum: 3 }),
            }),
            strategy: t.Literal('BEST_N_PAGES'),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    preprocessConfig: t.Optional(
      t.Object(
        {
          autoRotate: t.Boolean(),
          imageQuality: t.UnionEnum(['LOW', 'HIGH'], { default: undefined }),
          maxPages: t.Integer({ minimum: 1, maximum: 3 }),
        },
        { additionalProperties: false },
      ),
    ),
    width: t.Optional(t.Integer({ minimum: 97, maximum: 1921 })),
  },
  { additionalProperties: false, title: 'POST /models' },
)

export const PostOrganizationsSchema = t.Object(
  { name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])) },
  { additionalProperties: false, title: 'POST /organizations' },
)

export const PostPaymentMethodsSchema = t.Object(
  {
    description: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
  },
  { additionalProperties: false, title: 'POST /paymentMethods' },
)

export const PostPredictionsSchema = t.Object(
  {
    autoRotate: t.Optional(t.Boolean()),
    documentId: t.String({ pattern: '^las:document:[a-f0-9]{32}$' }),
    imageQuality: t.Optional(t.UnionEnum(['LOW', 'HIGH'], { default: undefined })),
    maxPages: t.Optional(t.Integer({ minimum: 1, maximum: 3 })),
    modelId: t.String({ pattern: '^(|las:organization:[a-z0-9-_]+/)las:model:[a-z0-9-_]+$' }),
    postprocessConfig: t.Optional(
      t.Union([
        t.Object({ strategy: t.Literal('BEST_FIRST') }, { additionalProperties: false }),
        t.Object(
          {
            parameters: t.Object({
              collapse: t.Optional(t.Boolean()),
              n: t.Integer({ minimum: 1, maximum: 3 }),
            }),
            strategy: t.Literal('BEST_N_PAGES'),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    rotation: t.Optional(t.UnionEnum([0, 90, 180, 270], { default: undefined })),
    trainingId: t.Optional(t.String({ pattern: '^las:model-training:[a-f0-9]{32}$' })),
  },
  { additionalProperties: false, title: 'POST /predictions' },
)

export const PostSecretsSchema = t.Object(
  {
    data: t.Object({}),
    description: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
  },
  { additionalProperties: false, title: 'POST /secrets' },
)

export const PostSignUpSchema = t.Object(
  {
    email: t.String({ pattern: '^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\\.)+[A-Za-z]{2,}$' }),
    name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    password: t.String({
      pattern:
        '^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[\\^$*.\\[\\]{}\\(\\)?\\-"!@#%&/,><\':;|_~`])\\S{8,99}$',
    }),
    reCaptchaResponse: t.String(),
  },
  { additionalProperties: false, title: 'POST /users' },
)

export const PostTrainingsSchema = t.Object(
  {
    dataBundleIds: t.Optional(
      t.Array(t.String({ pattern: '^las:model-data-bundle:[a-f0-9]{32}$' }), { minItems: 1 }),
    ),
    dataScientistAssistance: t.Optional(t.Boolean()),
    description: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    instanceType: t.Optional(
      t.Union([
        t.UnionEnum(['small-gpu', 'medium-gpu', 'large-gpu'], { default: undefined }),
        t.Null(),
      ]),
    ),
    metadata: t.Optional(t.Object({})),
    name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    warmStartConfig: t.Optional(
      t.Object(
        { trainingId: t.String({ pattern: '^las:model-training:[a-f0-9]{32}$' }) },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false, title: 'POST /models/{modelId}/trainings' },
)

export const PostTransitionExecutionSchema = t.Object(
  {},
  { title: 'POST /transitions/{transitionId}/executions' },
)

export const PostTransitionsSchema = t.Object(
  {
    description: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    inputJsonSchema: t.Optional(t.Object({})),
    name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    outputJsonSchema: t.Optional(t.Object({})),
    parameters: t.Optional(
      t.Union([
        t.Object(
          {
            cpu: t.Optional(t.UnionEnum([256, 512, 1024], { default: undefined })),
            environment: t.Optional(t.Record(t.String(), t.String())),
            environmentSecrets: t.Optional(
              t.Array(t.String({ pattern: '^las:secret:[a-f0-9]{32}$' })),
            ),
            imageUrl: t.String(),
            memory: t.Optional(t.UnionEnum([512, 1024, 2048, 4096, 8192], { default: undefined })),
            secretId: t.Optional(t.String({ pattern: '^las:secret:[a-f0-9]{32}$' })),
          },
          { additionalProperties: false },
        ),
        t.Object(
          {
            assets: t.Optional(
              t.Object(
                {
                  jsRemoteComponent: t.Optional(t.String({ pattern: '^las:asset:[a-f0-9]{32}$' })),
                },
                { additionalProperties: t.String({ pattern: '^las:asset:[a-f0-9]{32}$' }) },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    timeoutInSeconds: t.Optional(t.Integer({ minimum: 60, maximum: 1800 })),
    transitionType: t.UnionEnum(['docker', 'manual'], { default: undefined }),
  },
  { additionalProperties: false, title: 'POST /transitions' },
)

export const PostUsersSchema = t.Object(
  {
    appClientId: t.Optional(t.String({ pattern: '^las:app-client:[a-z0-9-_]+$' })),
    avatar: t.Optional(t.Union([t.String({ maxLength: 131072 }), t.Null()])),
    email: t.String({ pattern: '^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\\.)+[A-Za-z]{2,}$' }),
    metadata: t.Optional(t.Object({})),
    name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
  },
  { additionalProperties: false, title: 'POST /users' },
)

export const PostWorkflowExecutionsSchema = t.Object(
  { input: t.Object({}) },
  { additionalProperties: false, title: 'POST /workflows/{workflowId}/executions' },
)

export const PostWorkflowsSchema = t.Object(
  {
    completedConfig: t.Optional(
      t.Object(
        {
          environment: t.Optional(t.Record(t.String(), t.String())),
          environmentSecrets: t.Optional(
            t.Array(t.String({ pattern: '^las:secret:[a-f0-9]{32}$' })),
          ),
          imageUrl: t.String(),
          secretId: t.Optional(t.String({ pattern: '^las:secret:[a-f0-9]{32}$' })),
        },
        { additionalProperties: false },
      ),
    ),
    description: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    errorConfig: t.Optional(
      t.Object(
        {
          email: t.Optional(
            t.String({
              pattern: '^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\\.)+[A-Za-z]{2,}$',
            }),
          ),
          manualRetry: t.Optional(t.Boolean()),
        },
        { additionalProperties: false },
      ),
    ),
    name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    specification: t.Object(
      {
        definition: t.Object({}),
        language: t.Optional(t.Literal('ASL')),
        version: t.Optional(t.Literal('1.0.0')),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false, title: 'POST /workflows' },
)

export const PredictionSchema = t.Object(
  {
    createdBy: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    createdTime: t.Optional(
      t.Union([
        t.String({
          pattern:
            '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
        }),
        t.Null(),
      ]),
    ),
    documentId: t.String({ pattern: '^las:document:[a-f0-9]{32}$' }),
    inferenceTime: t.Number({ minimum: 0 }),
    modelId: t.String({ pattern: '^(|las:organization:[a-z0-9-_]+/)las:model:[a-z0-9-_]+$' }),
    predictionId: t.String({ pattern: '^las:prediction:[a-f0-9]{32}$' }),
    predictions: t.Array(
      t.Union([
        t.Object(
          {
            confidence: t.Number({ minimum: 0, maximum: 1 }),
            label: t.String({ pattern: '^[0-9A-Za-z-_]+$', minLength: 1, maxLength: 36 }),
            location: t.Optional(
              t.Array(t.Number({ minimum: 0, maximum: 1 }), { minItems: 4, maxItems: 4 }),
            ),
            page: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
            value: t.Union([t.String({ minLength: 1, maxLength: 512 }), t.Null()]),
          },
          { additionalProperties: false },
        ),
        t.Object(
          {
            label: t.String({ pattern: '^[0-9A-Za-z-_]+$', minLength: 1, maxLength: 36 }),
            page: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
            value: t.Array(
              t.Array(
                t.Object(
                  {
                    confidence: t.Number({ minimum: 0, maximum: 1 }),
                    label: t.String({ pattern: '^[0-9A-Za-z-_]+$', minLength: 1, maxLength: 36 }),
                    location: t.Optional(
                      t.Array(t.Number({ minimum: 0, maximum: 1 }), { minItems: 4, maxItems: 4 }),
                    ),
                    page: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
                    value: t.Union([t.String({ minLength: 1, maxLength: 512 }), t.Null()]),
                  },
                  { additionalProperties: false },
                ),
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    trainingId: t.Optional(
      t.Union([t.String({ pattern: '^las:model-training:[a-f0-9]{32}$' }), t.Null()]),
    ),
  },
  { additionalProperties: false, title: 'prediction' },
)

export const PredictionsSchema = t.Object(
  {
    nextToken: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    order: t.Optional(t.UnionEnum(['ascending', 'descending'], { default: undefined })),
    predictions: t.Array(
      t.Object(
        {
          createdBy: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
          createdTime: t.Optional(
            t.Union([
              t.String({
                pattern:
                  '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
              }),
              t.Null(),
            ]),
          ),
          documentId: t.String({ pattern: '^las:document:[a-f0-9]{32}$' }),
          inferenceTime: t.Number({ minimum: 0 }),
          modelId: t.String({ pattern: '^(|las:organization:[a-z0-9-_]+/)las:model:[a-z0-9-_]+$' }),
          predictionId: t.String({ pattern: '^las:prediction:[a-f0-9]{32}$' }),
          predictions: t.Array(
            t.Union([
              t.Object(
                {
                  confidence: t.Number({ minimum: 0, maximum: 1 }),
                  label: t.String({ pattern: '^[0-9A-Za-z-_]+$', minLength: 1, maxLength: 36 }),
                  location: t.Optional(
                    t.Array(t.Number({ minimum: 0, maximum: 1 }), { minItems: 4, maxItems: 4 }),
                  ),
                  page: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
                  value: t.Union([t.String({ minLength: 1, maxLength: 512 }), t.Null()]),
                },
                { additionalProperties: false },
              ),
              t.Object(
                {
                  label: t.String({ pattern: '^[0-9A-Za-z-_]+$', minLength: 1, maxLength: 36 }),
                  page: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
                  value: t.Array(
                    t.Array(
                      t.Object(
                        {
                          confidence: t.Number({ minimum: 0, maximum: 1 }),
                          label: t.String({
                            pattern: '^[0-9A-Za-z-_]+$',
                            minLength: 1,
                            maxLength: 36,
                          }),
                          location: t.Optional(
                            t.Array(t.Number({ minimum: 0, maximum: 1 }), {
                              minItems: 4,
                              maxItems: 4,
                            }),
                          ),
                          page: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
                          value: t.Union([t.String({ minLength: 1, maxLength: 512 }), t.Null()]),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
            ]),
          ),
          trainingId: t.Optional(
            t.Union([t.String({ pattern: '^las:model-training:[a-f0-9]{32}$' }), t.Null()]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    sortBy: t.Optional(t.Literal('createdTime')),
  },
  { additionalProperties: false, title: 'predictions' },
)

export const ProfileSchema = t.Object(
  {
    createdTime: t.Optional(
      t.Union([
        t.String({
          pattern:
            '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
        }),
        t.Null(),
      ]),
    ),
    email: t.Optional(
      t.String({ pattern: '^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\\.)+[A-Za-z]{2,}$' }),
    ),
    familyName: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    givenName: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    locale: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    metadata: t.Optional(t.Union([t.Object({}), t.Null()])),
    name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    picture: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    profileId: t.String({ pattern: '^las:profile:[a-f0-9]{32}$' }),
    updatedTime: t.Optional(
      t.Union([
        t.String({
          pattern:
            '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, title: 'profile' },
)

export const SecretSchema = t.Object(
  {
    createdBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    createdTime: t.Union([
      t.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      t.Null(),
    ]),
    description: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    name: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    secretId: t.String({ pattern: '^las:secret:[a-f0-9]{32}$' }),
    updatedBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    updatedTime: t.Union([
      t.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      t.Null(),
    ]),
  },
  { additionalProperties: false, title: 'secret' },
)

export const SecretsSchema = t.Object(
  {
    nextToken: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    secrets: t.Array(
      t.Object(
        {
          createdBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          createdTime: t.Union([
            t.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            t.Null(),
          ]),
          description: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          name: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          secretId: t.String({ pattern: '^las:secret:[a-f0-9]{32}$' }),
          updatedBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          updatedTime: t.Union([
            t.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            t.Null(),
          ]),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false, title: 'secrets' },
)

export const SignUpSchema = t.Object(
  {
    clientId: t.String(),
    username: t.String({
      pattern: '^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\\.)+[A-Za-z]{2,}$',
    }),
  },
  { additionalProperties: false, title: 'signup' },
)

export const TrainingSchema = t.Object(
  {
    createdBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    createdTime: t.Union([
      t.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      t.Null(),
    ]),
    dataBundleIds: t.Array(t.String({ pattern: '^las:model-data-bundle:[a-f0-9]{32}$' })),
    dataScientistAssistance: t.Optional(t.Boolean()),
    deploymentEnvironmentId: t.Optional(
      t.Union([
        t.String({
          pattern:
            '^(|las:organization:[a-z0-9-_]+/)las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$',
        }),
        t.Null(),
      ]),
    ),
    description: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    evaluation: t.Object({}),
    gpuHours: t.Union([t.Number({ minimum: 0 }), t.Null()]),
    instanceType: t.UnionEnum(['small-gpu', 'medium-gpu', 'large-gpu'], { default: undefined }),
    metadata: t.Union([t.Object({}), t.Null()]),
    modelId: t.String({ pattern: '^las:model:[a-z0-9-_]+$' }),
    name: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    status: t.UnionEnum(
      ['waiting-for-approval', 'pending', 'running', 'succeeded', 'failed', 'cancelled'],
      { default: undefined },
    ),
    trainingId: t.String({ pattern: '^las:model-training:[a-f0-9]{32}$' }),
    updatedBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    updatedTime: t.Union([
      t.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      t.Null(),
    ]),
    warmStartConfig: t.Optional(
      t.Union([
        t.Object(
          { trainingId: t.String({ pattern: '^las:model-training:[a-f0-9]{32}$' }) },
          { additionalProperties: false },
        ),
        t.Object({}, { additionalProperties: false }),
      ]),
    ),
  },
  { additionalProperties: false, title: 'training' },
)

export const TrainingsSchema = t.Object(
  {
    nextToken: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    status: t.Optional(
      t.Array(
        t.UnionEnum(
          ['waiting-for-approval', 'pending', 'running', 'succeeded', 'failed', 'cancelled'],
          { default: undefined },
        ),
      ),
    ),
    trainings: t.Array(
      t.Object(
        {
          createdBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          createdTime: t.Union([
            t.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            t.Null(),
          ]),
          dataBundleIds: t.Array(t.String({ pattern: '^las:model-data-bundle:[a-f0-9]{32}$' })),
          dataScientistAssistance: t.Optional(t.Boolean()),
          deploymentEnvironmentId: t.Optional(
            t.Union([
              t.String({
                pattern:
                  '^(|las:organization:[a-z0-9-_]+/)las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$',
              }),
              t.Null(),
            ]),
          ),
          description: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          evaluation: t.Object({}),
          gpuHours: t.Union([t.Number({ minimum: 0 }), t.Null()]),
          instanceType: t.UnionEnum(['small-gpu', 'medium-gpu', 'large-gpu'], {
            default: undefined,
          }),
          metadata: t.Union([t.Object({}), t.Null()]),
          modelId: t.String({ pattern: '^las:model:[a-z0-9-_]+$' }),
          name: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          status: t.UnionEnum(
            ['waiting-for-approval', 'pending', 'running', 'succeeded', 'failed', 'cancelled'],
            { default: undefined },
          ),
          trainingId: t.String({ pattern: '^las:model-training:[a-f0-9]{32}$' }),
          updatedBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          updatedTime: t.Union([
            t.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            t.Null(),
          ]),
          warmStartConfig: t.Optional(
            t.Union([
              t.Object(
                { trainingId: t.String({ pattern: '^las:model-training:[a-f0-9]{32}$' }) },
                { additionalProperties: false },
              ),
              t.Object({}, { additionalProperties: false }),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false, title: 'trainings' },
)

export const TransitionSchema = t.Object(
  {
    assets: t.Optional(
      t.Object(
        { jsRemoteComponent: t.Optional(t.String({ pattern: '^las:asset:[a-f0-9]{32}$' })) },
        { additionalProperties: t.String({ pattern: '^las:asset:[a-f0-9]{32}$' }) },
      ),
    ),
    createdBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    createdTime: t.Union([
      t.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      t.Null(),
    ]),
    description: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    inputJsonSchema: t.Optional(t.Object({})),
    name: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    outputJsonSchema: t.Optional(t.Object({})),
    parameters: t.Object({}),
    timeoutInSeconds: t.Integer({ minimum: 60, maximum: 1800 }),
    transitionId: t.Union([
      t.String({ pattern: '^las:transition:[a-f0-9]{32}$' }),
      t.String({ pattern: '^las:transition:commons-[0-9A-Za-z-]+$' }),
    ]),
    transitionType: t.UnionEnum(['docker', 'manual'], { default: undefined }),
    updatedBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    updatedTime: t.Union([
      t.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      t.Null(),
    ]),
  },
  { additionalProperties: false, title: 'transition' },
)

export const TransitionExecutionSchema = t.Object(
  {
    completedBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    endTime: t.Optional(
      t.Union([
        t.String({
          pattern:
            '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
        }),
        t.Null(),
      ]),
    ),
    executionId: t.String({ pattern: '^las:transition-execution:[a-f0-9]{32}$' }),
    input: t.Union([t.Object({}), t.Null()]),
    logId: t.Optional(t.Union([t.String({ pattern: '^las:log:[a-f0-9]{32}$' }), t.Null()])),
    startTime: t.Optional(
      t.Union([
        t.String({
          pattern:
            '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
        }),
        t.Null(),
      ]),
    ),
    status: t.UnionEnum(['running', 'succeeded', 'failed', 'rejected', 'retry'], {
      default: undefined,
    }),
    transitionId: t.Union([
      t.String({ pattern: '^las:transition:[a-f0-9]{32}$' }),
      t.String({ pattern: '^las:transition:commons-[0-9A-Za-z-]+$' }),
    ]),
  },
  { additionalProperties: false, title: 'transition-execution' },
)

export const TransitionExecutionsSchema = t.Object(
  {
    executions: t.Array(
      t.Object(
        {
          completedBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          endTime: t.Optional(
            t.Union([
              t.String({
                pattern:
                  '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
              }),
              t.Null(),
            ]),
          ),
          executionId: t.String({ pattern: '^las:transition-execution:[a-f0-9]{32}$' }),
          input: t.Union([t.Object({}), t.Null()]),
          logId: t.Optional(t.Union([t.String({ pattern: '^las:log:[a-f0-9]{32}$' }), t.Null()])),
          startTime: t.Optional(
            t.Union([
              t.String({
                pattern:
                  '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
              }),
              t.Null(),
            ]),
          ),
          status: t.UnionEnum(['running', 'succeeded', 'failed', 'rejected', 'retry'], {
            default: undefined,
          }),
          transitionId: t.Union([
            t.String({ pattern: '^las:transition:[a-f0-9]{32}$' }),
            t.String({ pattern: '^las:transition:commons-[0-9A-Za-z-]+$' }),
          ]),
        },
        { additionalProperties: false },
      ),
    ),
    nextToken: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    status: t.Optional(
      t.Array(
        t.UnionEnum(['running', 'succeeded', 'failed', 'rejected', 'retry'], {
          default: undefined,
        }),
      ),
    ),
    transitionId: t.Union([
      t.String({ pattern: '^las:transition:[a-f0-9]{32}$' }),
      t.String({ pattern: '^las:transition:commons-[0-9A-Za-z-]+$' }),
    ]),
  },
  { additionalProperties: false, title: 'transition-executions' },
)

export const TransitionsSchema = t.Object(
  {
    nextToken: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    transitionType: t.Optional(t.Array(t.UnionEnum(['docker', 'manual'], { default: undefined }))),
    transitions: t.Array(
      t.Object(
        {
          assets: t.Optional(
            t.Object(
              { jsRemoteComponent: t.Optional(t.String({ pattern: '^las:asset:[a-f0-9]{32}$' })) },
              { additionalProperties: t.String({ pattern: '^las:asset:[a-f0-9]{32}$' }) },
            ),
          ),
          createdBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          createdTime: t.Union([
            t.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            t.Null(),
          ]),
          description: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          inputJsonSchema: t.Optional(t.Object({})),
          name: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          outputJsonSchema: t.Optional(t.Object({})),
          parameters: t.Object({}),
          timeoutInSeconds: t.Integer({ minimum: 60, maximum: 1800 }),
          transitionId: t.Union([
            t.String({ pattern: '^las:transition:[a-f0-9]{32}$' }),
            t.String({ pattern: '^las:transition:commons-[0-9A-Za-z-]+$' }),
          ]),
          transitionType: t.UnionEnum(['docker', 'manual'], { default: undefined }),
          updatedBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          updatedTime: t.Union([
            t.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            t.Null(),
          ]),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false, title: 'transitions' },
)

export const UserSchema = t.Object(
  {
    avatar: t.Optional(t.Union([t.String({ maxLength: 131072 }), t.Null()])),
    createdBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    createdTime: t.Union([
      t.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      t.Null(),
    ]),
    email: t.String({ pattern: '^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\\.)+[A-Za-z]{2,}$' }),
    metadata: t.Optional(t.Union([t.Object({}), t.Null()])),
    name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    profileId: t.Optional(t.Union([t.String({ pattern: '^las:profile:[a-f0-9]{32}$' }), t.Null()])),
    updatedBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    updatedTime: t.Union([
      t.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      t.Null(),
    ]),
    userId: t.String({ pattern: '^las:user:[a-f0-9]{32}$' }),
  },
  { additionalProperties: false, title: 'user' },
)

export const UsersSchema = t.Object(
  {
    nextToken: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    users: t.Array(
      t.Object(
        {
          avatar: t.Optional(t.Union([t.String({ maxLength: 131072 }), t.Null()])),
          createdBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          createdTime: t.Union([
            t.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            t.Null(),
          ]),
          email: t.String({
            pattern: '^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\\.)+[A-Za-z]{2,}$',
          }),
          metadata: t.Optional(t.Union([t.Object({}), t.Null()])),
          name: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
          profileId: t.Optional(
            t.Union([t.String({ pattern: '^las:profile:[a-f0-9]{32}$' }), t.Null()]),
          ),
          updatedBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          updatedTime: t.Union([
            t.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            t.Null(),
          ]),
          userId: t.String({ pattern: '^las:user:[a-f0-9]{32}$' }),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false, title: 'users' },
)

export const WorkflowSchema = t.Object(
  {
    completedConfig: t.Union([
      t.Object(
        {
          environment: t.Optional(t.Record(t.String(), t.String())),
          environmentSecrets: t.Optional(
            t.Array(t.String({ pattern: '^las:secret:[a-f0-9]{32}$' })),
          ),
          imageUrl: t.String(),
          secretId: t.Optional(t.String({ pattern: '^las:secret:[a-f0-9]{32}$' })),
        },
        { additionalProperties: false },
      ),
      t.Null(),
    ]),
    createdBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    createdTime: t.Union([
      t.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      t.Null(),
    ]),
    description: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    errorConfig: t.Union([
      t.Object(
        {
          email: t.Optional(
            t.String({
              pattern: '^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\\.)+[A-Za-z]{2,}$',
            }),
          ),
          manualRetry: t.Optional(t.Boolean()),
        },
        { additionalProperties: false },
      ),
      t.Null(),
    ]),
    name: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    numberOfRunningExecutions: t.Integer({ maximum: 9007199254740991 }),
    updatedBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    updatedTime: t.Union([
      t.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      t.Null(),
    ]),
    workflowId: t.String({ pattern: '^las:workflow:[a-f0-9]{32}$' }),
  },
  { additionalProperties: false, title: 'workflow' },
)

export const WorkflowExecutionSchema = t.Object(
  {
    completedBy: t.Optional(
      t.Array(
        t.Union([
          t.String({ pattern: '^las:user:[a-f0-9]{32}$' }),
          t.String({ pattern: '^las:app-client:[a-z0-9-_]+$' }),
        ]),
      ),
    ),
    completedTaskLogId: t.Optional(
      t.Union([t.String({ pattern: '^las:log:[a-f0-9]{32}$' }), t.Null()]),
    ),
    endTime: t.Union([
      t.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      t.Null(),
    ]),
    events: t.Optional(t.Array(t.Object({}))),
    executionId: t.String({ pattern: '^las:workflow-execution:[a-f0-9]{32}$' }),
    input: t.Union([t.Object({}), t.Null()]),
    logId: t.Optional(t.Union([t.String({ pattern: '^las:log:[a-f0-9]{32}$' }), t.Null()])),
    output: t.Union([t.Object({}), t.Null()]),
    startTime: t.Union([
      t.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      t.Null(),
    ]),
    status: t.UnionEnum(['running', 'succeeded', 'failed', 'rejected', 'retry', 'error'], {
      default: undefined,
    }),
    transitionExecutions: t.Union([t.Object({}), t.Null()]),
    workflowId: t.String({ pattern: '^las:workflow:[a-f0-9]{32}$' }),
  },
  { additionalProperties: false, title: 'workflow-execution' },
)

export const WorkflowExecutionsSchema = t.Object(
  {
    executions: t.Array(
      t.Object(
        {
          completedBy: t.Optional(
            t.Array(
              t.Union([
                t.String({ pattern: '^las:user:[a-f0-9]{32}$' }),
                t.String({ pattern: '^las:app-client:[a-z0-9-_]+$' }),
              ]),
            ),
          ),
          completedTaskLogId: t.Optional(
            t.Union([t.String({ pattern: '^las:log:[a-f0-9]{32}$' }), t.Null()]),
          ),
          endTime: t.Union([
            t.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            t.Null(),
          ]),
          events: t.Optional(t.Array(t.Object({}))),
          executionId: t.String({ pattern: '^las:workflow-execution:[a-f0-9]{32}$' }),
          input: t.Union([t.Object({}), t.Null()]),
          logId: t.Optional(t.Union([t.String({ pattern: '^las:log:[a-f0-9]{32}$' }), t.Null()])),
          output: t.Union([t.Object({}), t.Null()]),
          startTime: t.Union([
            t.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            t.Null(),
          ]),
          status: t.UnionEnum(['running', 'succeeded', 'failed', 'rejected', 'retry', 'error'], {
            default: undefined,
          }),
          transitionExecutions: t.Union([t.Object({}), t.Null()]),
          workflowId: t.String({ pattern: '^las:workflow:[a-f0-9]{32}$' }),
        },
        { additionalProperties: false },
      ),
    ),
    nextToken: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    order: t.Optional(t.UnionEnum(['ascending', 'descending'], { default: undefined })),
    sortBy: t.Optional(t.UnionEnum(['startTime', 'endTime'], { default: undefined })),
    status: t.Optional(
      t.Array(
        t.UnionEnum(['running', 'succeeded', 'failed', 'rejected', 'retry', 'error'], {
          default: undefined,
        }),
      ),
    ),
    workflowId: t.String({ pattern: '^las:workflow:[a-f0-9]{32}$' }),
  },
  { additionalProperties: false, title: 'workflow-executions' },
)

export const WorkflowsSchema = t.Object(
  {
    nextToken: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
    workflows: t.Array(
      t.Object(
        {
          completedConfig: t.Union([
            t.Object(
              {
                environment: t.Optional(t.Record(t.String(), t.String())),
                environmentSecrets: t.Optional(
                  t.Array(t.String({ pattern: '^las:secret:[a-f0-9]{32}$' })),
                ),
                imageUrl: t.String(),
                secretId: t.Optional(t.String({ pattern: '^las:secret:[a-f0-9]{32}$' })),
              },
              { additionalProperties: false },
            ),
            t.Null(),
          ]),
          createdBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          createdTime: t.Union([
            t.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            t.Null(),
          ]),
          description: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          errorConfig: t.Union([
            t.Object(
              {
                email: t.Optional(
                  t.String({
                    pattern: '^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\\.)+[A-Za-z]{2,}$',
                  }),
                ),
                manualRetry: t.Optional(t.Boolean()),
              },
              { additionalProperties: false },
            ),
            t.Null(),
          ]),
          name: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          numberOfRunningExecutions: t.Integer({ maximum: 9007199254740991 }),
          updatedBy: t.Union([t.String({ maxLength: 4096 }), t.Null()]),
          updatedTime: t.Union([
            t.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            t.Null(),
          ]),
          workflowId: t.String({ pattern: '^las:workflow:[a-f0-9]{32}$' }),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false, title: 'workflows' },
)
