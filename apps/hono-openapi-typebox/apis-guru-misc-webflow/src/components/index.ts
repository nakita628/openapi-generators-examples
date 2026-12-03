import { Type, type Static } from 'typebox'

export const AppClientSchema = Type.Object(
  {
    appClientId: Type.String({ pattern: '^las:app-client:[a-z0-9-_]+$' }),
    callbackUrls: Type.Union([
      Type.Array(Type.String({ pattern: '^http://localhost.*|^https://.*' })),
      Type.Null(),
    ]),
    clientId: Type.String(),
    clientSecret: Type.Optional(Type.String()),
    createdBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    createdTime: Type.Union([
      Type.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      Type.Null(),
    ]),
    defaultLoginUrl: Type.Union([
      Type.String({ pattern: '^http://localhost.*|^https://.*' }),
      Type.Null(),
    ]),
    description: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    hasSecret: Type.Boolean(),
    loginUrls: Type.Union([
      Type.Array(Type.String({ pattern: '^http://localhost.*|^https://.*' })),
      Type.Null(),
    ]),
    logoutUrls: Type.Union([
      Type.Array(Type.String({ pattern: '^http://localhost.*|^https://.*' })),
      Type.Null(),
    ]),
    name: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    updatedBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    updatedTime: Type.Union([
      Type.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'AppClient', additionalProperties: false },
)

export type AppClient = Static<typeof AppClientSchema>

export const AppClientsSchema = Type.Object(
  {
    appClients: Type.Array(
      Type.Object(
        {
          appClientId: Type.String({ pattern: '^las:app-client:[a-z0-9-_]+$' }),
          callbackUrls: Type.Union([
            Type.Array(Type.String({ pattern: '^http://localhost.*|^https://.*' })),
            Type.Null(),
          ]),
          clientId: Type.String(),
          clientSecret: Type.Optional(Type.String()),
          createdBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          createdTime: Type.Union([
            Type.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            Type.Null(),
          ]),
          defaultLoginUrl: Type.Union([
            Type.String({ pattern: '^http://localhost.*|^https://.*' }),
            Type.Null(),
          ]),
          description: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          hasSecret: Type.Boolean(),
          loginUrls: Type.Union([
            Type.Array(Type.String({ pattern: '^http://localhost.*|^https://.*' })),
            Type.Null(),
          ]),
          logoutUrls: Type.Union([
            Type.Array(Type.String({ pattern: '^http://localhost.*|^https://.*' })),
            Type.Null(),
          ]),
          name: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          updatedBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          updatedTime: Type.Union([
            Type.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            Type.Null(),
          ]),
        },
        { additionalProperties: false },
      ),
    ),
    nextToken: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
  },
  { ref: 'AppClients', additionalProperties: false },
)

export type AppClients = Static<typeof AppClientsSchema>

export const AssetSchema = Type.Object(
  {
    assetId: Type.String({ pattern: '^las:asset:[a-f0-9]{32}$' }),
    content: Type.Optional(Type.String({ minLength: 1 })),
    contentMD5: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    createdBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    createdTime: Type.Union([
      Type.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      Type.Null(),
    ]),
    description: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    name: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    updatedBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    updatedTime: Type.Union([
      Type.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'Asset', additionalProperties: false },
)

export type Asset = Static<typeof AssetSchema>

export const AssetsSchema = Type.Object(
  {
    assets: Type.Array(
      Type.Object(
        {
          assetId: Type.String({ pattern: '^las:asset:[a-f0-9]{32}$' }),
          content: Type.Optional(Type.String({ minLength: 1 })),
          contentMD5: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          createdBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          createdTime: Type.Union([
            Type.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            Type.Null(),
          ]),
          description: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          name: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          updatedBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          updatedTime: Type.Union([
            Type.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            Type.Null(),
          ]),
        },
        { additionalProperties: false },
      ),
    ),
    nextToken: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
  },
  { ref: 'Assets', additionalProperties: false },
)

export type Assets = Static<typeof AssetsSchema>

export const DataBundleSchema = Type.Object(
  {
    createdBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    createdTime: Type.Union([
      Type.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      Type.Null(),
    ]),
    dataBundleId: Type.String({ pattern: '^las:model-data-bundle:[a-f0-9]{32}$' }),
    datasets: Type.Array(
      Type.Object(
        {
          containsPersonallyIdentifiableInformation: Type.Boolean(),
          createdBy: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
          createdTime: Type.Optional(
            Type.Union([
              Type.String({
                pattern:
                  '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
              }),
              Type.Null(),
            ]),
          ),
          datasetId: Type.String({ pattern: '^las:dataset:[a-f0-9]{32}$' }),
          description: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          groundTruthSummary: Type.Optional(Type.Object({})),
          metadata: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
          name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
          numberOfDocuments: Type.Integer({ minimum: 0 }),
          retentionInDays: Type.Integer({ minimum: 0, maximum: 1825 }),
          storageLocation: Type.Literal('EU'),
          updatedBy: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
          updatedTime: Type.Optional(
            Type.Union([
              Type.String({
                pattern:
                  '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
              }),
              Type.Null(),
            ]),
          ),
          version: Type.Integer({ minimum: 0 }),
        },
        { additionalProperties: false },
      ),
    ),
    description: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    modelId: Type.String({ pattern: '^las:model:[a-z0-9-_]+$' }),
    name: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    retentionInDays: Type.Optional(Type.Integer({ minimum: 1 })),
    status: Type.Union([
      Type.Literal('running'),
      Type.Literal('succeeded'),
      Type.Literal('failed'),
    ]),
    summary: Type.Union([Type.Object({}), Type.Null()]),
    updatedBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    updatedTime: Type.Union([
      Type.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'DataBundle', additionalProperties: false },
)

export type DataBundle = Static<typeof DataBundleSchema>

export const DataBundlesSchema = Type.Object(
  {
    dataBundles: Type.Array(
      Type.Object(
        {
          createdBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          createdTime: Type.Union([
            Type.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            Type.Null(),
          ]),
          dataBundleId: Type.String({ pattern: '^las:model-data-bundle:[a-f0-9]{32}$' }),
          datasets: Type.Array(
            Type.Object(
              {
                containsPersonallyIdentifiableInformation: Type.Boolean(),
                createdBy: Type.Optional(
                  Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
                ),
                createdTime: Type.Optional(
                  Type.Union([
                    Type.String({
                      pattern:
                        '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
                    }),
                    Type.Null(),
                  ]),
                ),
                datasetId: Type.String({ pattern: '^las:dataset:[a-f0-9]{32}$' }),
                description: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
                groundTruthSummary: Type.Optional(Type.Object({})),
                metadata: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
                name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
                numberOfDocuments: Type.Integer({ minimum: 0 }),
                retentionInDays: Type.Integer({ minimum: 0, maximum: 1825 }),
                storageLocation: Type.Literal('EU'),
                updatedBy: Type.Optional(
                  Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
                ),
                updatedTime: Type.Optional(
                  Type.Union([
                    Type.String({
                      pattern:
                        '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
                    }),
                    Type.Null(),
                  ]),
                ),
                version: Type.Integer({ minimum: 0 }),
              },
              { additionalProperties: false },
            ),
          ),
          description: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          modelId: Type.String({ pattern: '^las:model:[a-z0-9-_]+$' }),
          name: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          retentionInDays: Type.Optional(Type.Integer({ minimum: 1 })),
          status: Type.Union([
            Type.Literal('running'),
            Type.Literal('succeeded'),
            Type.Literal('failed'),
          ]),
          summary: Type.Union([Type.Object({}), Type.Null()]),
          updatedBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          updatedTime: Type.Union([
            Type.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            Type.Null(),
          ]),
        },
        { additionalProperties: false },
      ),
    ),
    nextToken: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    status: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('running'), Type.Literal('succeeded'), Type.Literal('failed')]),
      ),
    ),
  },
  { ref: 'DataBundles', additionalProperties: false },
)

export type DataBundles = Static<typeof DataBundlesSchema>

export const DatasetSchema = Type.Object(
  {
    containsPersonallyIdentifiableInformation: Type.Boolean(),
    createdBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    createdTime: Type.Union([
      Type.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      Type.Null(),
    ]),
    datasetId: Type.String({ pattern: '^las:dataset:[a-f0-9]{32}$' }),
    description: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    groundTruthSummary: Type.Object({}),
    metadata: Type.Union([Type.Object({}), Type.Null()]),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    numberOfDocuments: Type.Integer({ minimum: 0 }),
    retentionInDays: Type.Integer({ minimum: 0, maximum: 1825 }),
    storageLocation: Type.Literal('EU'),
    updatedBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    updatedTime: Type.Union([
      Type.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      Type.Null(),
    ]),
    version: Type.Integer({ minimum: 0 }),
  },
  { ref: 'Dataset', additionalProperties: false },
)

export type Dataset = Static<typeof DatasetSchema>

export const DatasetsSchema = Type.Object(
  {
    datasets: Type.Array(
      Type.Object(
        {
          containsPersonallyIdentifiableInformation: Type.Boolean(),
          createdBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          createdTime: Type.Union([
            Type.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            Type.Null(),
          ]),
          datasetId: Type.String({ pattern: '^las:dataset:[a-f0-9]{32}$' }),
          description: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          groundTruthSummary: Type.Object({}),
          metadata: Type.Union([Type.Object({}), Type.Null()]),
          name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
          numberOfDocuments: Type.Integer({ minimum: 0 }),
          retentionInDays: Type.Integer({ minimum: 0, maximum: 1825 }),
          storageLocation: Type.Literal('EU'),
          updatedBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          updatedTime: Type.Union([
            Type.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            Type.Null(),
          ]),
          version: Type.Integer({ minimum: 0 }),
        },
        { additionalProperties: false },
      ),
    ),
    nextToken: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
  },
  { ref: 'Datasets', additionalProperties: false },
)

export type Datasets = Static<typeof DatasetsSchema>

export const DeploymentEnvironmentSchema = Type.Object(
  {
    deploymentEnvironmentId: Type.String({
      pattern: '^las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$',
    }),
    description: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    modelDeploymentUnits: Type.Integer({ minimum: 0 }),
    name: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    organizationId: Type.Union([
      Type.String({ pattern: '^las:organization:[a-z0-9-_]+$' }),
      Type.Null(),
    ]),
    status: Type.Union([Type.Literal('available'), Type.Literal('unavailable')]),
  },
  { ref: 'DeploymentEnvironment', additionalProperties: false },
)

export type DeploymentEnvironment = Static<typeof DeploymentEnvironmentSchema>

export const DeploymentEnvironmentsSchema = Type.Object(
  {
    deploymentEnvironments: Type.Array(
      Type.Object(
        {
          deploymentEnvironmentId: Type.String({
            pattern: '^las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$',
          }),
          description: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          modelDeploymentUnits: Type.Integer({ minimum: 0 }),
          name: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          organizationId: Type.Union([
            Type.String({ pattern: '^las:organization:[a-z0-9-_]+$' }),
            Type.Null(),
          ]),
          status: Type.Union([Type.Literal('available'), Type.Literal('unavailable')]),
        },
        { additionalProperties: false },
      ),
    ),
    nextToken: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
  },
  { ref: 'DeploymentEnvironments', additionalProperties: false },
)

export type DeploymentEnvironments = Static<typeof DeploymentEnvironmentsSchema>

export const GroundTruthListSchema = Type.Cyclic(
  {
    GroundTruthListSchema: Type.Union([
      Type.Array(
        Type.Object(
          {
            label: Type.String({ pattern: '^[0-9A-Za-z-_]+$', minLength: 1, maxLength: 36 }),
            value: Type.Union([
              Type.String({ minLength: 0, maxLength: 512 }),
              Type.Union([Type.Any(), Type.Null()]),
              Type.Boolean(),
              Type.Number(),
              Type.Ref('GroundTruthListSchema'),
            ]),
          },
          { additionalProperties: false },
        ),
      ),
      Type.Array(
        Type.Array(
          Type.Object(
            {
              label: Type.String({ pattern: '^[0-9A-Za-z-_]+$', minLength: 1, maxLength: 36 }),
              value: Type.Union([
                Type.String({ minLength: 0, maxLength: 512 }),
                Type.Union([Type.Any(), Type.Null()]),
                Type.Boolean(),
                Type.Number(),
                Type.Ref('GroundTruthListSchema'),
              ]),
            },
            { additionalProperties: false },
          ),
        ),
      ),
    ]),
  },
  'GroundTruthListSchema',
  { ref: 'groundTruthList' },
)

export type GroundTruthList = Static<typeof GroundTruthListSchema>

export const DocumentSchema = Type.Object(
  {
    consentId: Type.Optional(Type.String({ pattern: '^las:consent:[a-f0-9]{32}$' })),
    content: Type.Optional(Type.String({ minLength: 1 })),
    contentMD5: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    contentType: Type.Union([
      Type.Literal('application/pdf'),
      Type.Literal('image/jpeg'),
      Type.Literal('image/png'),
      Type.Literal('image/tiff'),
    ]),
    createdBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    createdTime: Type.Union([
      Type.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      Type.Null(),
    ]),
    datasetId: Type.Optional(Type.String({ pattern: '^las:dataset:[a-f0-9]{32}$' })),
    description: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    documentId: Type.String({ pattern: '^las:document:[a-f0-9]{32}$' }),
    groundTruth: Type.Optional(
      Type.Array(
        Type.Object(
          {
            label: Type.String({ pattern: '^[0-9A-Za-z-_]+$', minLength: 1, maxLength: 36 }),
            value: Type.Union([
              Type.Union([Type.String({ minLength: 0, maxLength: 512 }), Type.Null()]),
              Type.Union([Type.Boolean(), Type.Null()]),
              Type.Union([Type.Number(), Type.Null()]),
              Type.Union([GroundTruthListSchema, Type.Null()]),
            ]),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    metadata: Type.Union([Type.Object({}), Type.Null()]),
    name: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    retentionInDays: Type.Integer({ minimum: 1 }),
    updatedBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    updatedTime: Type.Union([
      Type.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'Document', additionalProperties: false },
)

export type Document = Static<typeof DocumentSchema>

export const DocumentsSchema = Type.Object(
  {
    consentId: Type.Optional(Type.Array(Type.String({ pattern: '^las:consent:[a-f0-9]{32}$' }))),
    datasetId: Type.Optional(Type.Array(Type.String({ pattern: '^las:dataset:[a-f0-9]{32}$' }))),
    documents: Type.Array(
      Type.Object(
        {
          consentId: Type.Optional(Type.String({ pattern: '^las:consent:[a-f0-9]{32}$' })),
          content: Type.Optional(Type.String({ minLength: 1 })),
          contentMD5: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          contentType: Type.Union([
            Type.Literal('application/pdf'),
            Type.Literal('image/jpeg'),
            Type.Literal('image/png'),
            Type.Literal('image/tiff'),
          ]),
          createdBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          createdTime: Type.Union([
            Type.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            Type.Null(),
          ]),
          datasetId: Type.Optional(Type.String({ pattern: '^las:dataset:[a-f0-9]{32}$' })),
          description: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          documentId: Type.String({ pattern: '^las:document:[a-f0-9]{32}$' }),
          groundTruth: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  label: Type.String({ pattern: '^[0-9A-Za-z-_]+$', minLength: 1, maxLength: 36 }),
                  value: Type.Union([
                    Type.Union([Type.String({ minLength: 0, maxLength: 512 }), Type.Null()]),
                    Type.Union([Type.Boolean(), Type.Null()]),
                    Type.Union([Type.Number(), Type.Null()]),
                    Type.Union([GroundTruthListSchema, Type.Null()]),
                  ]),
                },
                { additionalProperties: false },
              ),
            ),
          ),
          metadata: Type.Union([Type.Object({}), Type.Null()]),
          name: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          retentionInDays: Type.Integer({ minimum: 1 }),
          updatedBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          updatedTime: Type.Union([
            Type.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            Type.Null(),
          ]),
        },
        { additionalProperties: false },
      ),
    ),
    nextToken: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    order: Type.Optional(Type.Union([Type.Literal('ascending'), Type.Literal('descending')])),
    sortBy: Type.Optional(Type.Literal('createdTime')),
  },
  { ref: 'Documents', additionalProperties: false },
)

export type Documents = Static<typeof DocumentsSchema>

export const EmptySchema = Type.Object({}, { ref: 'Empty' })

export type Empty = Static<typeof EmptySchema>

export const ErrorSchema = Type.Object({ message: Type.Optional(Type.String()) }, { ref: 'Error' })

export type Error = Static<typeof ErrorSchema>

export const LogSchema = Type.Object(
  {
    events: Type.Optional(Type.Array(Type.Object({}))),
    logId: Type.String({ pattern: '^las:log:[a-f0-9]{32}$' }),
    startTime: Type.Union([
      Type.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      Type.Null(),
    ]),
    transitionExecutionId: Type.Union([
      Type.String({ pattern: '^las:transition-execution:[a-f0-9]{32}$' }),
      Type.Null(),
    ]),
    transitionId: Type.Union([
      Type.Union([
        Type.String({ pattern: '^las:transition:[a-f0-9]{32}$' }),
        Type.String({ pattern: '^las:transition:commons-[0-9A-Za-z-]+$' }),
      ]),
      Type.Null(),
    ]),
    workflowExecutionId: Type.Union([
      Type.String({ pattern: '^las:workflow-execution:[a-f0-9]{32}$' }),
      Type.Null(),
    ]),
    workflowId: Type.Union([Type.String({ pattern: '^las:workflow:[a-f0-9]{32}$' }), Type.Null()]),
  },
  { ref: 'Log', additionalProperties: false },
)

export type Log = Static<typeof LogSchema>

export const LogsSchema = Type.Object(
  {
    logs: Type.Array(
      Type.Object(
        {
          events: Type.Optional(Type.Array(Type.Object({}))),
          logId: Type.String({ pattern: '^las:log:[a-f0-9]{32}$' }),
          startTime: Type.Union([
            Type.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            Type.Null(),
          ]),
          transitionExecutionId: Type.Union([
            Type.String({ pattern: '^las:transition-execution:[a-f0-9]{32}$' }),
            Type.Null(),
          ]),
          transitionId: Type.Union([
            Type.Union([
              Type.String({ pattern: '^las:transition:[a-f0-9]{32}$' }),
              Type.String({ pattern: '^las:transition:commons-[0-9A-Za-z-]+$' }),
            ]),
            Type.Null(),
          ]),
          workflowExecutionId: Type.Union([
            Type.String({ pattern: '^las:workflow-execution:[a-f0-9]{32}$' }),
            Type.Null(),
          ]),
          workflowId: Type.Union([
            Type.String({ pattern: '^las:workflow:[a-f0-9]{32}$' }),
            Type.Null(),
          ]),
        },
        { additionalProperties: false },
      ),
    ),
    nextToken: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    order: Type.Optional(Type.Union([Type.Literal('ascending'), Type.Literal('descending')])),
    transitionExecutionId: Type.Optional(
      Type.String({ pattern: '^las:transition-execution:[a-f0-9]{32}$' }),
    ),
    transitionId: Type.Optional(
      Type.Union([
        Type.String({ pattern: '^las:transition:[a-f0-9]{32}$' }),
        Type.String({ pattern: '^las:transition:commons-[0-9A-Za-z-]+$' }),
      ]),
    ),
    workflowExecutionId: Type.Optional(
      Type.String({ pattern: '^las:workflow-execution:[a-f0-9]{32}$' }),
    ),
    workflowId: Type.Optional(Type.String({ pattern: '^las:workflow:[a-f0-9]{32}$' })),
  },
  { ref: 'Logs', additionalProperties: false },
)

export type Logs = Static<typeof LogsSchema>

export const ModelSchema = Type.Object(
  {
    createdBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    createdTime: Type.Union([
      Type.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      Type.Null(),
    ]),
    description: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    fieldConfig: Type.Union([
      Type.Record(
        Type.String(),
        Type.Union([
          Type.Object({
            description: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
            enum: Type.Optional(
              Type.Array(
                Type.String({
                  pattern: '^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\\-./:;<=>?@\\[\\]\\^_`{|}~ ]+$',
                  minLength: 1,
                  maxLength: 512,
                }),
                { minItems: 1, maxItems: 500, uniqueItems: true },
              ),
            ),
            maxLength: Type.Optional(Type.Integer({ minimum: 1, maximum: 512 })),
            type: Type.Union([
              Type.Literal('amount'),
              Type.Literal('date'),
              Type.Literal('digits'),
              Type.Literal('enum'),
              Type.Literal('numeric'),
              Type.Literal('string'),
            ]),
          }),
          Type.Object({
            fields: Type.Record(
              Type.String(),
              Type.Object({
                description: Type.Optional(
                  Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
                ),
                enum: Type.Optional(
                  Type.Array(
                    Type.String({
                      pattern: '^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\\-./:;<=>?@\\[\\]\\^_`{|}~ ]+$',
                      minLength: 1,
                      maxLength: 512,
                    }),
                    { minItems: 1, maxItems: 500, uniqueItems: true },
                  ),
                ),
                maxLength: Type.Optional(Type.Integer({ minimum: 1, maximum: 512 })),
                type: Type.Union([
                  Type.Literal('amount'),
                  Type.Literal('date'),
                  Type.Literal('digits'),
                  Type.Literal('enum'),
                  Type.Literal('numeric'),
                  Type.Literal('string'),
                ]),
              }),
            ),
            type: Type.Literal('lines'),
          }),
        ]),
      ),
      Type.Null(),
    ]),
    height: Type.Integer({ minimum: 97, maximum: 1921 }),
    metadata: Type.Union([Type.Object({}), Type.Null()]),
    modelId: Type.String({ pattern: '^las:model:[a-z0-9-_]+$' }),
    name: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    numberOfDataBundles: Type.Integer({ minimum: 0 }),
    numberOfRunningTrainings: Type.Integer({ minimum: 0 }),
    organizationId: Type.String({ pattern: '^las:organization:[a-z0-9-_]+$' }),
    postprocessConfig: Type.Optional(
      Type.Union([
        Type.Object({ strategy: Type.Literal('BEST_FIRST') }, { additionalProperties: false }),
        Type.Object(
          {
            parameters: Type.Object({
              collapse: Type.Optional(Type.Boolean()),
              n: Type.Integer({ minimum: 1, maximum: 3 }),
            }),
            strategy: Type.Literal('BEST_N_PAGES'),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    preprocessConfig: Type.Object(
      {
        autoRotate: Type.Boolean(),
        imageQuality: Type.Union([Type.Literal('LOW'), Type.Literal('HIGH')]),
        maxPages: Type.Integer({ minimum: 1, maximum: 3 }),
      },
      { additionalProperties: false },
    ),
    status: Type.Union([Type.Literal('active'), Type.Literal('inactive')]),
    trainingId: Type.Union([
      Type.String({ pattern: '^las:model-training:[a-f0-9]{32}$' }),
      Type.Null(),
    ]),
    updatedBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    updatedTime: Type.Union([
      Type.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      Type.Null(),
    ]),
    width: Type.Integer({ minimum: 97, maximum: 1921 }),
  },
  { ref: 'Model', additionalProperties: false },
)

export type Model = Static<typeof ModelSchema>

export const ModelsSchema = Type.Object(
  {
    models: Type.Array(
      Type.Object(
        {
          createdBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          createdTime: Type.Union([
            Type.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            Type.Null(),
          ]),
          description: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          fieldConfig: Type.Union([
            Type.Record(
              Type.String(),
              Type.Union([
                Type.Object({
                  description: Type.Optional(
                    Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
                  ),
                  enum: Type.Optional(
                    Type.Array(
                      Type.String({
                        pattern: '^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\\-./:;<=>?@\\[\\]\\^_`{|}~ ]+$',
                        minLength: 1,
                        maxLength: 512,
                      }),
                      { minItems: 1, maxItems: 500, uniqueItems: true },
                    ),
                  ),
                  maxLength: Type.Optional(Type.Integer({ minimum: 1, maximum: 512 })),
                  type: Type.Union([
                    Type.Literal('amount'),
                    Type.Literal('date'),
                    Type.Literal('digits'),
                    Type.Literal('enum'),
                    Type.Literal('numeric'),
                    Type.Literal('string'),
                  ]),
                }),
                Type.Object({
                  fields: Type.Record(
                    Type.String(),
                    Type.Object({
                      description: Type.Optional(
                        Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
                      ),
                      enum: Type.Optional(
                        Type.Array(
                          Type.String({
                            pattern: '^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\\-./:;<=>?@\\[\\]\\^_`{|}~ ]+$',
                            minLength: 1,
                            maxLength: 512,
                          }),
                          { minItems: 1, maxItems: 500, uniqueItems: true },
                        ),
                      ),
                      maxLength: Type.Optional(Type.Integer({ minimum: 1, maximum: 512 })),
                      type: Type.Union([
                        Type.Literal('amount'),
                        Type.Literal('date'),
                        Type.Literal('digits'),
                        Type.Literal('enum'),
                        Type.Literal('numeric'),
                        Type.Literal('string'),
                      ]),
                    }),
                  ),
                  type: Type.Literal('lines'),
                }),
              ]),
            ),
            Type.Null(),
          ]),
          height: Type.Integer({ minimum: 97, maximum: 1921 }),
          metadata: Type.Union([Type.Object({}), Type.Null()]),
          modelId: Type.String({ pattern: '^las:model:[a-z0-9-_]+$' }),
          name: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          numberOfDataBundles: Type.Integer({ minimum: 0 }),
          numberOfRunningTrainings: Type.Integer({ minimum: 0 }),
          organizationId: Type.String({ pattern: '^las:organization:[a-z0-9-_]+$' }),
          postprocessConfig: Type.Optional(
            Type.Union([
              Type.Object(
                { strategy: Type.Literal('BEST_FIRST') },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  parameters: Type.Object({
                    collapse: Type.Optional(Type.Boolean()),
                    n: Type.Integer({ minimum: 1, maximum: 3 }),
                  }),
                  strategy: Type.Literal('BEST_N_PAGES'),
                },
                { additionalProperties: false },
              ),
            ]),
          ),
          preprocessConfig: Type.Object(
            {
              autoRotate: Type.Boolean(),
              imageQuality: Type.Union([Type.Literal('LOW'), Type.Literal('HIGH')]),
              maxPages: Type.Integer({ minimum: 1, maximum: 3 }),
            },
            { additionalProperties: false },
          ),
          status: Type.Union([Type.Literal('active'), Type.Literal('inactive')]),
          trainingId: Type.Union([
            Type.String({ pattern: '^las:model-training:[a-f0-9]{32}$' }),
            Type.Null(),
          ]),
          updatedBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          updatedTime: Type.Union([
            Type.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            Type.Null(),
          ]),
          width: Type.Integer({ minimum: 97, maximum: 1921 }),
        },
        { additionalProperties: false },
      ),
    ),
    nextToken: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
  },
  { ref: 'Models', additionalProperties: false },
)

export type Models = Static<typeof ModelsSchema>

export const OrganizationSchema = Type.Object(
  {
    clientId: Type.Optional(Type.Union([Type.String({ pattern: '^[0-9a-z]+$' }), Type.Null()])),
    deploymentsAllowed: Type.Optional(Type.Object({})),
    deploymentsCreated: Type.Optional(Type.Object({})),
    description: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    documentRetentionInDays: Type.Integer({ minimum: 1 }),
    monthlyNumberOfActiveModelsUsed: Type.Integer({ minimum: 0 }),
    monthlyNumberOfDataBundlesAllowed: Type.Integer({ minimum: 0 }),
    monthlyNumberOfDataBundlesCreated: Type.Integer({ minimum: 0 }),
    monthlyNumberOfDocumentsAllowed: Type.Integer({ minimum: 0 }),
    monthlyNumberOfDocumentsCreated: Type.Integer({ minimum: 0 }),
    monthlyNumberOfFieldPredictionsUsed: Type.Integer({ minimum: 0 }),
    monthlyNumberOfGpuHoursUsed: Type.Number({ minimum: 0 }),
    monthlyNumberOfModelDeploymentUnitsUsed: Type.Optional(Type.Integer({ minimum: 0 })),
    monthlyNumberOfPredictionsAllowed: Type.Integer({ minimum: 0 }),
    monthlyNumberOfPredictionsCreated: Type.Integer({ minimum: 0 }),
    monthlyNumberOfTrainingsAllowed: Type.Integer({ minimum: 0 }),
    monthlyNumberOfTrainingsCreated: Type.Integer({ minimum: 0 }),
    monthlyNumberOfTransitionExecutionsAllowed: Type.Integer({ minimum: 0 }),
    monthlyNumberOfTransitionExecutionsCreated: Type.Integer({ minimum: 0 }),
    monthlyNumberOfWorkflowExecutionsAllowed: Type.Integer({ minimum: 0 }),
    monthlyNumberOfWorkflowExecutionsCreated: Type.Integer({ minimum: 0 }),
    monthlyUsageSummary: Type.Object({}),
    name: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    numberOfAppClientsAllowed: Type.Integer({ minimum: 0 }),
    numberOfAppClientsCreated: Type.Integer({ minimum: 0 }),
    numberOfAssetsAllowed: Type.Integer({ minimum: 0 }),
    numberOfAssetsCreated: Type.Integer({ minimum: 0 }),
    numberOfDatasetsAllowed: Type.Optional(Type.Integer({ minimum: 0 })),
    numberOfDatasetsCreated: Type.Optional(Type.Integer({ minimum: 0 })),
    numberOfModelsAllowed: Type.Integer({ minimum: 0 }),
    numberOfModelsCreated: Type.Integer({ minimum: 0 }),
    numberOfSecretsAllowed: Type.Integer({ minimum: 0 }),
    numberOfSecretsCreated: Type.Integer({ minimum: 0 }),
    numberOfTransitionsAllowed: Type.Integer({ minimum: 0 }),
    numberOfTransitionsCreated: Type.Integer({ minimum: 0 }),
    numberOfUsersAllowed: Type.Integer({ minimum: 0 }),
    numberOfUsersCreated: Type.Integer({ minimum: 0 }),
    numberOfWorkflowsAllowed: Type.Integer({ minimum: 0 }),
    numberOfWorkflowsCreated: Type.Integer({ minimum: 0 }),
    organizationId: Type.String({ pattern: '^las:organization:[a-z0-9-_]+$' }),
    paymentMethodId: Type.Union([
      Type.String({ pattern: '^las:payment-method:[a-f0-9]{32}$' }),
      Type.Null(),
    ]),
    planId: Type.Union([
      Type.String({
        pattern: '^(|las:organization:[a-z0-9-_]+/)las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$',
      }),
      Type.Null(),
    ]),
    updatedBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    updatedTime: Type.Union([
      Type.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'Organization', additionalProperties: false },
)

export type Organization = Static<typeof OrganizationSchema>

export const OrganizationsSchema = Type.Object(
  {
    nextToken: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    organizations: Type.Array(
      Type.Object(
        {
          clientId: Type.Optional(
            Type.Union([Type.String({ pattern: '^[0-9a-z]+$' }), Type.Null()]),
          ),
          deploymentsAllowed: Type.Optional(Type.Object({})),
          deploymentsCreated: Type.Optional(Type.Object({})),
          description: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          documentRetentionInDays: Type.Integer({ minimum: 1 }),
          monthlyNumberOfActiveModelsUsed: Type.Integer({ minimum: 0 }),
          monthlyNumberOfDataBundlesAllowed: Type.Integer({ minimum: 0 }),
          monthlyNumberOfDataBundlesCreated: Type.Integer({ minimum: 0 }),
          monthlyNumberOfDocumentsAllowed: Type.Integer({ minimum: 0 }),
          monthlyNumberOfDocumentsCreated: Type.Integer({ minimum: 0 }),
          monthlyNumberOfFieldPredictionsUsed: Type.Integer({ minimum: 0 }),
          monthlyNumberOfGpuHoursUsed: Type.Number({ minimum: 0 }),
          monthlyNumberOfModelDeploymentUnitsUsed: Type.Optional(Type.Integer({ minimum: 0 })),
          monthlyNumberOfPredictionsAllowed: Type.Integer({ minimum: 0 }),
          monthlyNumberOfPredictionsCreated: Type.Integer({ minimum: 0 }),
          monthlyNumberOfTrainingsAllowed: Type.Integer({ minimum: 0 }),
          monthlyNumberOfTrainingsCreated: Type.Integer({ minimum: 0 }),
          monthlyNumberOfTransitionExecutionsAllowed: Type.Integer({ minimum: 0 }),
          monthlyNumberOfTransitionExecutionsCreated: Type.Integer({ minimum: 0 }),
          monthlyNumberOfWorkflowExecutionsAllowed: Type.Integer({ minimum: 0 }),
          monthlyNumberOfWorkflowExecutionsCreated: Type.Integer({ minimum: 0 }),
          monthlyUsageSummary: Type.Object({}),
          name: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          numberOfAppClientsAllowed: Type.Integer({ minimum: 0 }),
          numberOfAppClientsCreated: Type.Integer({ minimum: 0 }),
          numberOfAssetsAllowed: Type.Integer({ minimum: 0 }),
          numberOfAssetsCreated: Type.Integer({ minimum: 0 }),
          numberOfDatasetsAllowed: Type.Optional(Type.Integer({ minimum: 0 })),
          numberOfDatasetsCreated: Type.Optional(Type.Integer({ minimum: 0 })),
          numberOfModelsAllowed: Type.Integer({ minimum: 0 }),
          numberOfModelsCreated: Type.Integer({ minimum: 0 }),
          numberOfSecretsAllowed: Type.Integer({ minimum: 0 }),
          numberOfSecretsCreated: Type.Integer({ minimum: 0 }),
          numberOfTransitionsAllowed: Type.Integer({ minimum: 0 }),
          numberOfTransitionsCreated: Type.Integer({ minimum: 0 }),
          numberOfUsersAllowed: Type.Integer({ minimum: 0 }),
          numberOfUsersCreated: Type.Integer({ minimum: 0 }),
          numberOfWorkflowsAllowed: Type.Integer({ minimum: 0 }),
          numberOfWorkflowsCreated: Type.Integer({ minimum: 0 }),
          organizationId: Type.String({ pattern: '^las:organization:[a-z0-9-_]+$' }),
          paymentMethodId: Type.Union([
            Type.String({ pattern: '^las:payment-method:[a-f0-9]{32}$' }),
            Type.Null(),
          ]),
          planId: Type.Union([
            Type.String({
              pattern:
                '^(|las:organization:[a-z0-9-_]+/)las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$',
            }),
            Type.Null(),
          ]),
          updatedBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          updatedTime: Type.Union([
            Type.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            Type.Null(),
          ]),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'Organizations', additionalProperties: false },
)

export type Organizations = Static<typeof OrganizationsSchema>

export const PatchAppClientIdSchema = Type.Object(
  {
    defaultLoginUrl: Type.Optional(Type.String({ pattern: '^http://localhost.*|^https://.*' })),
    description: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    loginUrls: Type.Optional(
      Type.Array(Type.String({ pattern: '^http://localhost.*|^https://.*' })),
    ),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
  },
  { ref: 'PatchAppClientId', additionalProperties: false, minProperties: 1 },
)

export type PatchAppClientId = Static<typeof PatchAppClientIdSchema>

export const PatchAssetIdSchema = Type.Object(
  {
    content: Type.Optional(Type.String({ minLength: 1 })),
    description: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
  },
  { ref: 'PatchAssetId', additionalProperties: false, minProperties: 1 },
)

export type PatchAssetId = Static<typeof PatchAssetIdSchema>

export const PatchDataBundleIdSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
  },
  { ref: 'PatchDataBundleId', additionalProperties: false, minProperties: 1 },
)

export type PatchDataBundleId = Static<typeof PatchDataBundleIdSchema>

export const PatchDatasetIdSchema = Type.Object(
  {
    containsPersonallyIdentifiableInformation: Type.Optional(Type.Boolean()),
    description: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    metadata: Type.Optional(Type.Object({})),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    retentionInDays: Type.Optional(Type.Integer({ minimum: 1 })),
  },
  { ref: 'PatchDatasetId', additionalProperties: false, minProperties: 1 },
)

export type PatchDatasetId = Static<typeof PatchDatasetIdSchema>

export const PatchDocumentIdSchema = Type.Object(
  {
    datasetId: Type.Optional(Type.String({ pattern: '^las:dataset:[a-f0-9]{32}$' })),
    description: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    groundTruth: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object(
            {
              label: Type.String({ pattern: '^[0-9A-Za-z-_]+$', minLength: 1, maxLength: 36 }),
              value: Type.Union([
                Type.Union([Type.String({ minLength: 0, maxLength: 512 }), Type.Null()]),
                Type.Union([Type.Boolean(), Type.Null()]),
                Type.Union([Type.Number(), Type.Null()]),
                Type.Union([GroundTruthListSchema, Type.Null()]),
              ]),
            },
            { additionalProperties: false },
          ),
        ),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(Type.Object({})),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    retentionInDays: Type.Optional(Type.Integer({ minimum: 1 })),
  },
  { ref: 'PatchDocumentId', additionalProperties: false, minProperties: 1 },
)

export type PatchDocumentId = Static<typeof PatchDocumentIdSchema>

export const PatchModelIdSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    fieldConfig: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Union([
          Type.Object({
            description: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
            enum: Type.Optional(
              Type.Array(
                Type.String({
                  pattern: '^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\\-./:;<=>?@\\[\\]\\^_`{|}~ ]+$',
                  minLength: 1,
                  maxLength: 512,
                }),
                { minItems: 1, maxItems: 500, uniqueItems: true },
              ),
            ),
            maxLength: Type.Optional(Type.Integer({ minimum: 1, maximum: 512 })),
            type: Type.Union([
              Type.Literal('amount'),
              Type.Literal('date'),
              Type.Literal('digits'),
              Type.Literal('enum'),
              Type.Literal('numeric'),
              Type.Literal('string'),
            ]),
          }),
          Type.Object({
            fields: Type.Record(
              Type.String(),
              Type.Object({
                description: Type.Optional(
                  Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
                ),
                enum: Type.Optional(
                  Type.Array(
                    Type.String({
                      pattern: '^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\\-./:;<=>?@\\[\\]\\^_`{|}~ ]+$',
                      minLength: 1,
                      maxLength: 512,
                    }),
                    { minItems: 1, maxItems: 500, uniqueItems: true },
                  ),
                ),
                maxLength: Type.Optional(Type.Integer({ minimum: 1, maximum: 512 })),
                type: Type.Union([
                  Type.Literal('amount'),
                  Type.Literal('date'),
                  Type.Literal('digits'),
                  Type.Literal('enum'),
                  Type.Literal('numeric'),
                  Type.Literal('string'),
                ]),
              }),
            ),
            type: Type.Literal('lines'),
          }),
        ]),
      ),
    ),
    height: Type.Optional(Type.Integer({ minimum: 97, maximum: 1921 })),
    metadata: Type.Optional(Type.Object({})),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    postprocessConfig: Type.Optional(
      Type.Union([
        Type.Object({ strategy: Type.Literal('BEST_FIRST') }, { additionalProperties: false }),
        Type.Object(
          {
            parameters: Type.Object({
              collapse: Type.Optional(Type.Boolean()),
              n: Type.Integer({ minimum: 1, maximum: 3 }),
            }),
            strategy: Type.Literal('BEST_N_PAGES'),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    preprocessConfig: Type.Optional(
      Type.Object(
        {
          autoRotate: Type.Boolean(),
          imageQuality: Type.Union([Type.Literal('LOW'), Type.Literal('HIGH')]),
          maxPages: Type.Integer({ minimum: 1, maximum: 3 }),
        },
        { additionalProperties: false },
      ),
    ),
    trainingId: Type.Optional(
      Type.Union([Type.String({ pattern: '^las:model-training:[a-f0-9]{32}$' }), Type.Null()]),
    ),
    width: Type.Optional(Type.Integer({ minimum: 97, maximum: 1921 })),
  },
  { ref: 'PatchModelId', additionalProperties: false, minProperties: 1 },
)

export type PatchModelId = Static<typeof PatchModelIdSchema>

export const PatchOrganizationIdSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    paymentMethodId: Type.Optional(Type.String({ pattern: '^las:payment-method:[a-f0-9]{32}$' })),
    planId: Type.Optional(
      Type.String({
        pattern: '^(|las:organization:[a-z0-9-_]+/)las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$',
      }),
    ),
  },
  { ref: 'PatchOrganizationId', additionalProperties: false, minProperties: 1 },
)

export type PatchOrganizationId = Static<typeof PatchOrganizationIdSchema>

export const PatchPaymentMethodIdSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    stripeSetupIntentSecret: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'PatchPaymentMethodId', additionalProperties: false, minProperties: 1 },
)

export type PatchPaymentMethodId = Static<typeof PatchPaymentMethodIdSchema>

export const PatchSecretIdSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({})),
    description: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
  },
  { ref: 'PatchSecretId', additionalProperties: false, minProperties: 1 },
)

export type PatchSecretId = Static<typeof PatchSecretIdSchema>

export const PatchTrainingIdSchema = Type.Object(
  {
    deploymentEnvironmentId: Type.Optional(
      Type.Union([
        Type.String({
          pattern:
            '^(|las:organization:[a-z0-9-_]+/)las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$',
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    metadata: Type.Optional(Type.Object({})),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    status: Type.Optional(Type.Literal('cancelled')),
  },
  { ref: 'PatchTrainingId', additionalProperties: false, minProperties: 1 },
)

export type PatchTrainingId = Static<typeof PatchTrainingIdSchema>

export const PatchTransistionExecutionIdSchema = Type.Union(
  [
    Type.Object({ status: Type.Optional(Type.Literal('succeeded')) }),
    Type.Object({
      status: Type.Optional(
        Type.Union([Type.Literal('failed'), Type.Literal('rejected'), Type.Literal('retry')]),
      ),
    }),
  ],
  { ref: 'PatchTransistionExecutionId' },
)

export type PatchTransistionExecutionId = Static<typeof PatchTransistionExecutionIdSchema>

export const PatchTransitionIdSchema = Type.Object(
  {
    assets: Type.Optional(
      Type.Object(
        { jsRemoteComponent: Type.Optional(Type.String({ pattern: '^las:asset:[a-f0-9]{32}$' })) },
        { additionalProperties: Type.String({ pattern: '^las:asset:[a-f0-9]{32}$' }) },
      ),
    ),
    description: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    environment: Type.Optional(Type.Record(Type.String(), Type.String())),
    environmentSecrets: Type.Optional(
      Type.Array(Type.String({ pattern: '^las:secret:[a-f0-9]{32}$' })),
    ),
    inputJsonSchema: Type.Optional(Type.Object({})),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    outputJsonSchema: Type.Optional(Type.Object({})),
    parameters: Type.Optional(
      Type.Union([
        Type.Object(
          {
            cpu: Type.Optional(
              Type.Union([Type.Literal(256), Type.Literal(512), Type.Literal(1024)]),
            ),
            environment: Type.Optional(
              Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()]),
            ),
            environmentSecrets: Type.Optional(
              Type.Union([
                Type.Array(Type.String({ pattern: '^las:secret:[a-f0-9]{32}$' })),
                Type.Null(),
              ]),
            ),
            imageUrl: Type.Optional(Type.String()),
            memory: Type.Optional(
              Type.Union([
                Type.Literal(512),
                Type.Literal(1024),
                Type.Literal(2048),
                Type.Literal(4096),
                Type.Literal(8192),
              ]),
            ),
            secretId: Type.Optional(
              Type.Union([Type.String({ pattern: '^las:secret:[a-f0-9]{32}$' }), Type.Null()]),
            ),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            assets: Type.Optional(
              Type.Object(
                {
                  jsRemoteComponent: Type.Optional(
                    Type.String({ pattern: '^las:asset:[a-f0-9]{32}$' }),
                  ),
                },
                { additionalProperties: Type.String({ pattern: '^las:asset:[a-f0-9]{32}$' }) },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
  },
  { ref: 'PatchTransitionId', additionalProperties: false, minProperties: 1 },
)

export type PatchTransitionId = Static<typeof PatchTransitionIdSchema>

export const PatchUserIdSchema = Type.Object(
  {
    avatar: Type.Optional(Type.Union([Type.String({ maxLength: 131072 }), Type.Null()])),
    metadata: Type.Optional(Type.Object({})),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
  },
  { ref: 'PatchUserId', additionalProperties: false, minProperties: 1 },
)

export type PatchUserId = Static<typeof PatchUserIdSchema>

export const PatchWorkflowExecutionIdSchema = Type.Object(
  {
    nextTransitionId: Type.Union([
      Type.String({ pattern: '^las:transition:[a-f0-9]{32}$' }),
      Type.String({ pattern: '^las:transition:commons-[0-9A-Za-z-]+$' }),
    ]),
  },
  { ref: 'PatchWorkflowExecutionId', additionalProperties: false },
)

export type PatchWorkflowExecutionId = Static<typeof PatchWorkflowExecutionIdSchema>

export const PatchWorkflowIdSchema = Type.Object(
  {
    completedConfig: Type.Optional(
      Type.Object(
        {
          environment: Type.Optional(Type.Record(Type.String(), Type.String())),
          environmentSecrets: Type.Optional(
            Type.Array(Type.String({ pattern: '^las:secret:[a-f0-9]{32}$' })),
          ),
          imageUrl: Type.String(),
          secretId: Type.Optional(Type.String({ pattern: '^las:secret:[a-f0-9]{32}$' })),
        },
        { additionalProperties: false },
      ),
    ),
    description: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    errorConfig: Type.Optional(
      Type.Object(
        {
          email: Type.Optional(
            Type.String({
              pattern: '^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\\.)+[A-Za-z]{2,}$',
            }),
          ),
          manualRetry: Type.Optional(Type.Boolean()),
        },
        { additionalProperties: false },
      ),
    ),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
  },
  { ref: 'PatchWorkflowId', additionalProperties: false, minProperties: 1 },
)

export type PatchWorkflowId = Static<typeof PatchWorkflowIdSchema>

export const PaymentMethodSchema = Type.Object(
  {
    createdBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    createdTime: Type.Union([
      Type.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      Type.Null(),
    ]),
    description: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    details: Type.Union([Type.Object({}), Type.Null()]),
    name: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    paymentMethodId: Type.String({ pattern: '^las:payment-method:[a-f0-9]{32}$' }),
    stripePublishableKey: Type.Optional(
      Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    ),
    stripeSetupIntentSecret: Type.Optional(
      Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    ),
    updatedBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    updatedTime: Type.Union([
      Type.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'PaymentMethod', additionalProperties: false },
)

export type PaymentMethod = Static<typeof PaymentMethodSchema>

export const PaymentMethodsSchema = Type.Object(
  {
    nextToken: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    paymentMethods: Type.Array(
      Type.Object(
        {
          createdBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          createdTime: Type.Union([
            Type.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            Type.Null(),
          ]),
          description: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          details: Type.Union([Type.Object({}), Type.Null()]),
          name: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          paymentMethodId: Type.String({ pattern: '^las:payment-method:[a-f0-9]{32}$' }),
          stripePublishableKey: Type.Optional(
            Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          ),
          stripeSetupIntentSecret: Type.Optional(
            Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          ),
          updatedBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          updatedTime: Type.Union([
            Type.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            Type.Null(),
          ]),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'PaymentMethods', additionalProperties: false },
)

export type PaymentMethods = Static<typeof PaymentMethodsSchema>

export const PlanSchema = Type.Object(
  {
    activeModels: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    available: Type.Boolean(),
    currency: Type.Union([Type.Literal('USD'), Type.Literal('EUR'), Type.Literal('NOK')]),
    description: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    fieldPredictions: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    gpuHours: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    latest: Type.Integer({ minimum: 1 }),
    license: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    modelDeploymentUnits: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    name: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    organizationId: Type.Union([
      Type.String({ pattern: '^las:organization:[a-z0-9-_]+$' }),
      Type.Null(),
    ]),
    planId: Type.String({ pattern: '^las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$' }),
  },
  { ref: 'Plan', additionalProperties: false },
)

export type Plan = Static<typeof PlanSchema>

export const PlansSchema = Type.Object(
  {
    nextToken: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    plans: Type.Array(
      Type.Object(
        {
          activeModels: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
          available: Type.Boolean(),
          currency: Type.Union([Type.Literal('USD'), Type.Literal('EUR'), Type.Literal('NOK')]),
          description: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
          fieldPredictions: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
          gpuHours: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
          latest: Type.Integer({ minimum: 1 }),
          license: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
          modelDeploymentUnits: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
          name: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          organizationId: Type.Union([
            Type.String({ pattern: '^las:organization:[a-z0-9-_]+$' }),
            Type.Null(),
          ]),
          planId: Type.String({ pattern: '^las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$' }),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'Plans', additionalProperties: false },
)

export type Plans = Static<typeof PlansSchema>

export const PostAppClientsSchema = Type.Object(
  {
    callbackUrls: Type.Optional(
      Type.Array(Type.String({ pattern: '^http://localhost.*|^https://.*' })),
    ),
    defaultLoginUrl: Type.Optional(Type.String({ pattern: '^http://localhost.*|^https://.*' })),
    description: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    generateSecret: Type.Optional(Type.Boolean({ default: true })),
    loginUrls: Type.Optional(
      Type.Array(Type.String({ pattern: '^http://localhost.*|^https://.*' })),
    ),
    logoutUrls: Type.Optional(
      Type.Array(Type.String({ pattern: '^http://localhost.*|^https://.*' })),
    ),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
  },
  { ref: 'PostAppClients', additionalProperties: false },
)

export type PostAppClients = Static<typeof PostAppClientsSchema>

export const PostAssetsSchema = Type.Object(
  {
    content: Type.String({ minLength: 1, maxLength: 6250000 }),
    description: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
  },
  { ref: 'PostAssets', additionalProperties: false },
)

export type PostAssets = Static<typeof PostAssetsSchema>

export const PostDataBundlesSchema = Type.Object(
  {
    datasetIds: Type.Optional(
      Type.Array(Type.String({ pattern: '^las:dataset:[a-f0-9]{32}$' }), { minItems: 1 }),
    ),
    description: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
  },
  { ref: 'PostDataBundles', additionalProperties: false },
)

export type PostDataBundles = Static<typeof PostDataBundlesSchema>

export const PostDatasetsSchema = Type.Object(
  {
    containsPersonallyIdentifiableInformation: Type.Optional(Type.Boolean()),
    description: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    metadata: Type.Optional(Type.Object({})),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    retentionInDays: Type.Optional(Type.Integer({ minimum: 1 })),
  },
  { ref: 'PostDatasets', additionalProperties: false },
)

export type PostDatasets = Static<typeof PostDatasetsSchema>

export const PostDocumentsSchema = Type.Object(
  {
    consentId: Type.Optional(Type.String({ pattern: '^las:consent:[a-f0-9]{32}$' })),
    content: Type.String({ minLength: 1, maxLength: 6250000 }),
    contentType: Type.Union([
      Type.Union([
        Type.Literal('application/pdf'),
        Type.Literal('image/jpeg'),
        Type.Literal('image/png'),
        Type.Literal('image/tiff'),
      ]),
      Type.Null(),
    ]),
    datasetId: Type.Optional(Type.String({ pattern: '^las:dataset:[a-f0-9]{32}$' })),
    description: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    groundTruth: Type.Optional(
      Type.Array(
        Type.Object(
          {
            label: Type.String({ pattern: '^[0-9A-Za-z-_]+$', minLength: 1, maxLength: 36 }),
            value: Type.Union([
              Type.Union([Type.String({ minLength: 0, maxLength: 512 }), Type.Null()]),
              Type.Union([Type.Boolean(), Type.Null()]),
              Type.Union([Type.Number(), Type.Null()]),
              Type.Union([GroundTruthListSchema, Type.Null()]),
            ]),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    metadata: Type.Optional(Type.Object({})),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    retentionInDays: Type.Optional(Type.Integer({ minimum: 1 })),
  },
  { ref: 'PostDocuments', additionalProperties: false },
)

export type PostDocuments = Static<typeof PostDocumentsSchema>

export const PostHeartbeatsSchema = Type.Object({}, { ref: 'PostHeartbeats' })

export type PostHeartbeats = Static<typeof PostHeartbeatsSchema>

export const PostModelsSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    fieldConfig: Type.Record(
      Type.String(),
      Type.Union([
        Type.Object({
          description: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
          enum: Type.Optional(
            Type.Array(
              Type.String({
                pattern: '^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\\-./:;<=>?@\\[\\]\\^_`{|}~ ]+$',
                minLength: 1,
                maxLength: 512,
              }),
              { minItems: 1, maxItems: 500, uniqueItems: true },
            ),
          ),
          maxLength: Type.Optional(Type.Integer({ minimum: 1, maximum: 512 })),
          type: Type.Union([
            Type.Literal('amount'),
            Type.Literal('date'),
            Type.Literal('digits'),
            Type.Literal('enum'),
            Type.Literal('numeric'),
            Type.Literal('string'),
          ]),
        }),
        Type.Object({
          fields: Type.Record(
            Type.String(),
            Type.Object({
              description: Type.Optional(
                Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
              ),
              enum: Type.Optional(
                Type.Array(
                  Type.String({
                    pattern: '^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\\-./:;<=>?@\\[\\]\\^_`{|}~ ]+$',
                    minLength: 1,
                    maxLength: 512,
                  }),
                  { minItems: 1, maxItems: 500, uniqueItems: true },
                ),
              ),
              maxLength: Type.Optional(Type.Integer({ minimum: 1, maximum: 512 })),
              type: Type.Union([
                Type.Literal('amount'),
                Type.Literal('date'),
                Type.Literal('digits'),
                Type.Literal('enum'),
                Type.Literal('numeric'),
                Type.Literal('string'),
              ]),
            }),
          ),
          type: Type.Literal('lines'),
        }),
      ]),
    ),
    height: Type.Optional(Type.Integer({ minimum: 97, maximum: 1921 })),
    metadata: Type.Optional(Type.Object({})),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    postprocessConfig: Type.Optional(
      Type.Union([
        Type.Object({ strategy: Type.Literal('BEST_FIRST') }, { additionalProperties: false }),
        Type.Object(
          {
            parameters: Type.Object({
              collapse: Type.Optional(Type.Boolean()),
              n: Type.Integer({ minimum: 1, maximum: 3 }),
            }),
            strategy: Type.Literal('BEST_N_PAGES'),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    preprocessConfig: Type.Optional(
      Type.Object(
        {
          autoRotate: Type.Boolean(),
          imageQuality: Type.Union([Type.Literal('LOW'), Type.Literal('HIGH')]),
          maxPages: Type.Integer({ minimum: 1, maximum: 3 }),
        },
        { additionalProperties: false },
      ),
    ),
    width: Type.Optional(Type.Integer({ minimum: 97, maximum: 1921 })),
  },
  { ref: 'PostModels', additionalProperties: false },
)

export type PostModels = Static<typeof PostModelsSchema>

export const PostOrganizationsSchema = Type.Object(
  { name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])) },
  { ref: 'PostOrganizations', additionalProperties: false },
)

export type PostOrganizations = Static<typeof PostOrganizationsSchema>

export const PostPaymentMethodsSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
  },
  { ref: 'PostPaymentMethods', additionalProperties: false },
)

export type PostPaymentMethods = Static<typeof PostPaymentMethodsSchema>

export const PostPredictionsSchema = Type.Object(
  {
    autoRotate: Type.Optional(Type.Boolean()),
    documentId: Type.String({ pattern: '^las:document:[a-f0-9]{32}$' }),
    imageQuality: Type.Optional(Type.Union([Type.Literal('LOW'), Type.Literal('HIGH')])),
    maxPages: Type.Optional(Type.Integer({ minimum: 1, maximum: 3 })),
    modelId: Type.String({ pattern: '^(|las:organization:[a-z0-9-_]+/)las:model:[a-z0-9-_]+$' }),
    postprocessConfig: Type.Optional(
      Type.Union([
        Type.Object({ strategy: Type.Literal('BEST_FIRST') }, { additionalProperties: false }),
        Type.Object(
          {
            parameters: Type.Object({
              collapse: Type.Optional(Type.Boolean()),
              n: Type.Integer({ minimum: 1, maximum: 3 }),
            }),
            strategy: Type.Literal('BEST_N_PAGES'),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    rotation: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(90), Type.Literal(180), Type.Literal(270)]),
    ),
    trainingId: Type.Optional(Type.String({ pattern: '^las:model-training:[a-f0-9]{32}$' })),
  },
  { ref: 'PostPredictions', additionalProperties: false },
)

export type PostPredictions = Static<typeof PostPredictionsSchema>

export const PostSecretsSchema = Type.Object(
  {
    data: Type.Object({}),
    description: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
  },
  { ref: 'PostSecrets', additionalProperties: false },
)

export type PostSecrets = Static<typeof PostSecretsSchema>

export const PostSignUpSchema = Type.Object(
  {
    email: Type.String({
      pattern: '^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\\.)+[A-Za-z]{2,}$',
    }),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    password: Type.String({
      pattern:
        '^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[\\^$*.\\[\\]{}\\(\\)?\\-"!@#%&/,><\':;|_~`])\\S{8,99}$',
    }),
    reCaptchaResponse: Type.String(),
  },
  { ref: 'PostSignUp', additionalProperties: false },
)

export type PostSignUp = Static<typeof PostSignUpSchema>

export const PostTrainingsSchema = Type.Object(
  {
    dataBundleIds: Type.Optional(
      Type.Array(Type.String({ pattern: '^las:model-data-bundle:[a-f0-9]{32}$' }), { minItems: 1 }),
    ),
    dataScientistAssistance: Type.Optional(Type.Boolean()),
    description: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    instanceType: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Literal('small-gpu'),
          Type.Literal('medium-gpu'),
          Type.Literal('large-gpu'),
        ]),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(Type.Object({})),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    warmStartConfig: Type.Optional(
      Type.Object(
        { trainingId: Type.String({ pattern: '^las:model-training:[a-f0-9]{32}$' }) },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'PostTrainings', additionalProperties: false },
)

export type PostTrainings = Static<typeof PostTrainingsSchema>

export const PostTransitionExecutionSchema = Type.Object({}, { ref: 'PostTransitionExecution' })

export type PostTransitionExecution = Static<typeof PostTransitionExecutionSchema>

export const PostTransitionsSchema = Type.Object(
  {
    description: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    inputJsonSchema: Type.Optional(Type.Object({})),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    outputJsonSchema: Type.Optional(Type.Object({})),
    parameters: Type.Optional(
      Type.Union([
        Type.Object(
          {
            cpu: Type.Optional(
              Type.Union([Type.Literal(256), Type.Literal(512), Type.Literal(1024)]),
            ),
            environment: Type.Optional(Type.Record(Type.String(), Type.String())),
            environmentSecrets: Type.Optional(
              Type.Array(Type.String({ pattern: '^las:secret:[a-f0-9]{32}$' })),
            ),
            imageUrl: Type.String(),
            memory: Type.Optional(
              Type.Union([
                Type.Literal(512),
                Type.Literal(1024),
                Type.Literal(2048),
                Type.Literal(4096),
                Type.Literal(8192),
              ]),
            ),
            secretId: Type.Optional(Type.String({ pattern: '^las:secret:[a-f0-9]{32}$' })),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            assets: Type.Optional(
              Type.Object(
                {
                  jsRemoteComponent: Type.Optional(
                    Type.String({ pattern: '^las:asset:[a-f0-9]{32}$' }),
                  ),
                },
                { additionalProperties: Type.String({ pattern: '^las:asset:[a-f0-9]{32}$' }) },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    timeoutInSeconds: Type.Optional(Type.Integer({ minimum: 60, maximum: 1800 })),
    transitionType: Type.Union([Type.Literal('docker'), Type.Literal('manual')]),
  },
  { ref: 'PostTransitions', additionalProperties: false },
)

export type PostTransitions = Static<typeof PostTransitionsSchema>

export const PostUsersSchema = Type.Object(
  {
    appClientId: Type.Optional(Type.String({ pattern: '^las:app-client:[a-z0-9-_]+$' })),
    avatar: Type.Optional(Type.Union([Type.String({ maxLength: 131072 }), Type.Null()])),
    email: Type.String({
      pattern: '^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\\.)+[A-Za-z]{2,}$',
    }),
    metadata: Type.Optional(Type.Object({})),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
  },
  { ref: 'PostUsers', additionalProperties: false },
)

export type PostUsers = Static<typeof PostUsersSchema>

export const PostWorkflowExecutionsSchema = Type.Object(
  { input: Type.Object({}) },
  { ref: 'PostWorkflowExecutions', additionalProperties: false },
)

export type PostWorkflowExecutions = Static<typeof PostWorkflowExecutionsSchema>

export const PostWorkflowsSchema = Type.Object(
  {
    completedConfig: Type.Optional(
      Type.Object(
        {
          environment: Type.Optional(Type.Record(Type.String(), Type.String())),
          environmentSecrets: Type.Optional(
            Type.Array(Type.String({ pattern: '^las:secret:[a-f0-9]{32}$' })),
          ),
          imageUrl: Type.String(),
          secretId: Type.Optional(Type.String({ pattern: '^las:secret:[a-f0-9]{32}$' })),
        },
        { additionalProperties: false },
      ),
    ),
    description: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    errorConfig: Type.Optional(
      Type.Object(
        {
          email: Type.Optional(
            Type.String({
              pattern: '^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\\.)+[A-Za-z]{2,}$',
            }),
          ),
          manualRetry: Type.Optional(Type.Boolean()),
        },
        { additionalProperties: false },
      ),
    ),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    specification: Type.Object(
      {
        definition: Type.Object({}),
        language: Type.Optional(Type.Literal('ASL')),
        version: Type.Optional(Type.Literal('1.0.0')),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'PostWorkflows', additionalProperties: false },
)

export type PostWorkflows = Static<typeof PostWorkflowsSchema>

export const PredictionSchema = Type.Object(
  {
    createdBy: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    createdTime: Type.Optional(
      Type.Union([
        Type.String({
          pattern:
            '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
        }),
        Type.Null(),
      ]),
    ),
    documentId: Type.String({ pattern: '^las:document:[a-f0-9]{32}$' }),
    inferenceTime: Type.Number({ minimum: 0 }),
    modelId: Type.String({ pattern: '^(|las:organization:[a-z0-9-_]+/)las:model:[a-z0-9-_]+$' }),
    predictionId: Type.String({ pattern: '^las:prediction:[a-f0-9]{32}$' }),
    predictions: Type.Array(
      Type.Union([
        Type.Object(
          {
            confidence: Type.Number({ minimum: 0, maximum: 1 }),
            label: Type.String({ pattern: '^[0-9A-Za-z-_]+$', minLength: 1, maxLength: 36 }),
            location: Type.Optional(
              Type.Array(Type.Number({ minimum: 0, maximum: 1 }), { minItems: 4, maxItems: 4 }),
            ),
            page: Type.Optional(Type.Integer({ minimum: 0 })),
            value: Type.Union([Type.String({ minLength: 1, maxLength: 512 }), Type.Null()]),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            label: Type.String({ pattern: '^[0-9A-Za-z-_]+$', minLength: 1, maxLength: 36 }),
            page: Type.Optional(Type.Integer({ minimum: 0 })),
            value: Type.Array(
              Type.Array(
                Type.Object(
                  {
                    confidence: Type.Number({ minimum: 0, maximum: 1 }),
                    label: Type.String({
                      pattern: '^[0-9A-Za-z-_]+$',
                      minLength: 1,
                      maxLength: 36,
                    }),
                    location: Type.Optional(
                      Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                        minItems: 4,
                        maxItems: 4,
                      }),
                    ),
                    page: Type.Optional(Type.Integer({ minimum: 0 })),
                    value: Type.Union([Type.String({ minLength: 1, maxLength: 512 }), Type.Null()]),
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
    trainingId: Type.Optional(
      Type.Union([Type.String({ pattern: '^las:model-training:[a-f0-9]{32}$' }), Type.Null()]),
    ),
  },
  { ref: 'Prediction', additionalProperties: false },
)

export type Prediction = Static<typeof PredictionSchema>

export const PredictionsSchema = Type.Object(
  {
    nextToken: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    order: Type.Optional(Type.Union([Type.Literal('ascending'), Type.Literal('descending')])),
    predictions: Type.Array(
      Type.Object(
        {
          createdBy: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
          createdTime: Type.Optional(
            Type.Union([
              Type.String({
                pattern:
                  '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
              }),
              Type.Null(),
            ]),
          ),
          documentId: Type.String({ pattern: '^las:document:[a-f0-9]{32}$' }),
          inferenceTime: Type.Number({ minimum: 0 }),
          modelId: Type.String({
            pattern: '^(|las:organization:[a-z0-9-_]+/)las:model:[a-z0-9-_]+$',
          }),
          predictionId: Type.String({ pattern: '^las:prediction:[a-f0-9]{32}$' }),
          predictions: Type.Array(
            Type.Union([
              Type.Object(
                {
                  confidence: Type.Number({ minimum: 0, maximum: 1 }),
                  label: Type.String({ pattern: '^[0-9A-Za-z-_]+$', minLength: 1, maxLength: 36 }),
                  location: Type.Optional(
                    Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                      minItems: 4,
                      maxItems: 4,
                    }),
                  ),
                  page: Type.Optional(Type.Integer({ minimum: 0 })),
                  value: Type.Union([Type.String({ minLength: 1, maxLength: 512 }), Type.Null()]),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  label: Type.String({ pattern: '^[0-9A-Za-z-_]+$', minLength: 1, maxLength: 36 }),
                  page: Type.Optional(Type.Integer({ minimum: 0 })),
                  value: Type.Array(
                    Type.Array(
                      Type.Object(
                        {
                          confidence: Type.Number({ minimum: 0, maximum: 1 }),
                          label: Type.String({
                            pattern: '^[0-9A-Za-z-_]+$',
                            minLength: 1,
                            maxLength: 36,
                          }),
                          location: Type.Optional(
                            Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                              minItems: 4,
                              maxItems: 4,
                            }),
                          ),
                          page: Type.Optional(Type.Integer({ minimum: 0 })),
                          value: Type.Union([
                            Type.String({ minLength: 1, maxLength: 512 }),
                            Type.Null(),
                          ]),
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
          trainingId: Type.Optional(
            Type.Union([
              Type.String({ pattern: '^las:model-training:[a-f0-9]{32}$' }),
              Type.Null(),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    sortBy: Type.Optional(Type.Literal('createdTime')),
  },
  { ref: 'Predictions', additionalProperties: false },
)

export type Predictions = Static<typeof PredictionsSchema>

export const ProfileSchema = Type.Object(
  {
    createdTime: Type.Optional(
      Type.Union([
        Type.String({
          pattern:
            '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
        }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(
      Type.String({ pattern: '^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\\.)+[A-Za-z]{2,}$' }),
    ),
    familyName: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    givenName: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    locale: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    metadata: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    picture: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    profileId: Type.String({ pattern: '^las:profile:[a-f0-9]{32}$' }),
    updatedTime: Type.Optional(
      Type.Union([
        Type.String({
          pattern:
            '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Profile', additionalProperties: false },
)

export type Profile = Static<typeof ProfileSchema>

export const SecretSchema = Type.Object(
  {
    createdBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    createdTime: Type.Union([
      Type.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      Type.Null(),
    ]),
    description: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    name: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    secretId: Type.String({ pattern: '^las:secret:[a-f0-9]{32}$' }),
    updatedBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    updatedTime: Type.Union([
      Type.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'Secret', additionalProperties: false },
)

export type Secret = Static<typeof SecretSchema>

export const SecretsSchema = Type.Object(
  {
    nextToken: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    secrets: Type.Array(
      Type.Object(
        {
          createdBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          createdTime: Type.Union([
            Type.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            Type.Null(),
          ]),
          description: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          name: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          secretId: Type.String({ pattern: '^las:secret:[a-f0-9]{32}$' }),
          updatedBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          updatedTime: Type.Union([
            Type.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            Type.Null(),
          ]),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'Secrets', additionalProperties: false },
)

export type Secrets = Static<typeof SecretsSchema>

export const SignUpSchema = Type.Object(
  {
    clientId: Type.String(),
    username: Type.String({
      pattern: '^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\\.)+[A-Za-z]{2,}$',
    }),
  },
  { ref: 'SignUp', additionalProperties: false },
)

export type SignUp = Static<typeof SignUpSchema>

export const TrainingSchema = Type.Object(
  {
    createdBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    createdTime: Type.Union([
      Type.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      Type.Null(),
    ]),
    dataBundleIds: Type.Array(Type.String({ pattern: '^las:model-data-bundle:[a-f0-9]{32}$' })),
    dataScientistAssistance: Type.Optional(Type.Boolean()),
    deploymentEnvironmentId: Type.Optional(
      Type.Union([
        Type.String({
          pattern:
            '^(|las:organization:[a-z0-9-_]+/)las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$',
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    evaluation: Type.Object({}),
    gpuHours: Type.Union([Type.Number({ minimum: 0 }), Type.Null()]),
    instanceType: Type.Union([
      Type.Literal('small-gpu'),
      Type.Literal('medium-gpu'),
      Type.Literal('large-gpu'),
    ]),
    metadata: Type.Union([Type.Object({}), Type.Null()]),
    modelId: Type.String({ pattern: '^las:model:[a-z0-9-_]+$' }),
    name: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    status: Type.Union([
      Type.Literal('waiting-for-approval'),
      Type.Literal('pending'),
      Type.Literal('running'),
      Type.Literal('succeeded'),
      Type.Literal('failed'),
      Type.Literal('cancelled'),
    ]),
    trainingId: Type.String({ pattern: '^las:model-training:[a-f0-9]{32}$' }),
    updatedBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    updatedTime: Type.Union([
      Type.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      Type.Null(),
    ]),
    warmStartConfig: Type.Optional(
      Type.Union([
        Type.Object(
          { trainingId: Type.String({ pattern: '^las:model-training:[a-f0-9]{32}$' }) },
          { additionalProperties: false },
        ),
        Type.Object({}, { additionalProperties: false }),
      ]),
    ),
  },
  { ref: 'Training', additionalProperties: false },
)

export type Training = Static<typeof TrainingSchema>

export const TrainingsSchema = Type.Object(
  {
    nextToken: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    status: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('waiting-for-approval'),
          Type.Literal('pending'),
          Type.Literal('running'),
          Type.Literal('succeeded'),
          Type.Literal('failed'),
          Type.Literal('cancelled'),
        ]),
      ),
    ),
    trainings: Type.Array(
      Type.Object(
        {
          createdBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          createdTime: Type.Union([
            Type.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            Type.Null(),
          ]),
          dataBundleIds: Type.Array(
            Type.String({ pattern: '^las:model-data-bundle:[a-f0-9]{32}$' }),
          ),
          dataScientistAssistance: Type.Optional(Type.Boolean()),
          deploymentEnvironmentId: Type.Optional(
            Type.Union([
              Type.String({
                pattern:
                  '^(|las:organization:[a-z0-9-_]+/)las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$',
              }),
              Type.Null(),
            ]),
          ),
          description: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          evaluation: Type.Object({}),
          gpuHours: Type.Union([Type.Number({ minimum: 0 }), Type.Null()]),
          instanceType: Type.Union([
            Type.Literal('small-gpu'),
            Type.Literal('medium-gpu'),
            Type.Literal('large-gpu'),
          ]),
          metadata: Type.Union([Type.Object({}), Type.Null()]),
          modelId: Type.String({ pattern: '^las:model:[a-z0-9-_]+$' }),
          name: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          status: Type.Union([
            Type.Literal('waiting-for-approval'),
            Type.Literal('pending'),
            Type.Literal('running'),
            Type.Literal('succeeded'),
            Type.Literal('failed'),
            Type.Literal('cancelled'),
          ]),
          trainingId: Type.String({ pattern: '^las:model-training:[a-f0-9]{32}$' }),
          updatedBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          updatedTime: Type.Union([
            Type.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            Type.Null(),
          ]),
          warmStartConfig: Type.Optional(
            Type.Union([
              Type.Object(
                { trainingId: Type.String({ pattern: '^las:model-training:[a-f0-9]{32}$' }) },
                { additionalProperties: false },
              ),
              Type.Object({}, { additionalProperties: false }),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'Trainings', additionalProperties: false },
)

export type Trainings = Static<typeof TrainingsSchema>

export const TransitionSchema = Type.Object(
  {
    assets: Type.Optional(
      Type.Object(
        { jsRemoteComponent: Type.Optional(Type.String({ pattern: '^las:asset:[a-f0-9]{32}$' })) },
        { additionalProperties: Type.String({ pattern: '^las:asset:[a-f0-9]{32}$' }) },
      ),
    ),
    createdBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    createdTime: Type.Union([
      Type.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      Type.Null(),
    ]),
    description: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    inputJsonSchema: Type.Optional(Type.Object({})),
    name: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    outputJsonSchema: Type.Optional(Type.Object({})),
    parameters: Type.Object({}),
    timeoutInSeconds: Type.Integer({ minimum: 60, maximum: 1800 }),
    transitionId: Type.Union([
      Type.String({ pattern: '^las:transition:[a-f0-9]{32}$' }),
      Type.String({ pattern: '^las:transition:commons-[0-9A-Za-z-]+$' }),
    ]),
    transitionType: Type.Union([Type.Literal('docker'), Type.Literal('manual')]),
    updatedBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    updatedTime: Type.Union([
      Type.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'Transition', additionalProperties: false },
)

export type Transition = Static<typeof TransitionSchema>

export const TransitionExecutionSchema = Type.Object(
  {
    completedBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    endTime: Type.Optional(
      Type.Union([
        Type.String({
          pattern:
            '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
        }),
        Type.Null(),
      ]),
    ),
    executionId: Type.String({ pattern: '^las:transition-execution:[a-f0-9]{32}$' }),
    input: Type.Union([Type.Object({}), Type.Null()]),
    logId: Type.Optional(
      Type.Union([Type.String({ pattern: '^las:log:[a-f0-9]{32}$' }), Type.Null()]),
    ),
    startTime: Type.Optional(
      Type.Union([
        Type.String({
          pattern:
            '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Union([
      Type.Literal('running'),
      Type.Literal('succeeded'),
      Type.Literal('failed'),
      Type.Literal('rejected'),
      Type.Literal('retry'),
    ]),
    transitionId: Type.Union([
      Type.String({ pattern: '^las:transition:[a-f0-9]{32}$' }),
      Type.String({ pattern: '^las:transition:commons-[0-9A-Za-z-]+$' }),
    ]),
  },
  { ref: 'TransitionExecution', additionalProperties: false },
)

export type TransitionExecution = Static<typeof TransitionExecutionSchema>

export const TransitionExecutionsSchema = Type.Object(
  {
    executions: Type.Array(
      Type.Object(
        {
          completedBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          endTime: Type.Optional(
            Type.Union([
              Type.String({
                pattern:
                  '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
              }),
              Type.Null(),
            ]),
          ),
          executionId: Type.String({ pattern: '^las:transition-execution:[a-f0-9]{32}$' }),
          input: Type.Union([Type.Object({}), Type.Null()]),
          logId: Type.Optional(
            Type.Union([Type.String({ pattern: '^las:log:[a-f0-9]{32}$' }), Type.Null()]),
          ),
          startTime: Type.Optional(
            Type.Union([
              Type.String({
                pattern:
                  '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
              }),
              Type.Null(),
            ]),
          ),
          status: Type.Union([
            Type.Literal('running'),
            Type.Literal('succeeded'),
            Type.Literal('failed'),
            Type.Literal('rejected'),
            Type.Literal('retry'),
          ]),
          transitionId: Type.Union([
            Type.String({ pattern: '^las:transition:[a-f0-9]{32}$' }),
            Type.String({ pattern: '^las:transition:commons-[0-9A-Za-z-]+$' }),
          ]),
        },
        { additionalProperties: false },
      ),
    ),
    nextToken: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    status: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('running'),
          Type.Literal('succeeded'),
          Type.Literal('failed'),
          Type.Literal('rejected'),
          Type.Literal('retry'),
        ]),
      ),
    ),
    transitionId: Type.Union([
      Type.String({ pattern: '^las:transition:[a-f0-9]{32}$' }),
      Type.String({ pattern: '^las:transition:commons-[0-9A-Za-z-]+$' }),
    ]),
  },
  { ref: 'TransitionExecutions', additionalProperties: false },
)

export type TransitionExecutions = Static<typeof TransitionExecutionsSchema>

export const TransitionsSchema = Type.Object(
  {
    nextToken: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    transitionType: Type.Optional(
      Type.Array(Type.Union([Type.Literal('docker'), Type.Literal('manual')])),
    ),
    transitions: Type.Array(
      Type.Object(
        {
          assets: Type.Optional(
            Type.Object(
              {
                jsRemoteComponent: Type.Optional(
                  Type.String({ pattern: '^las:asset:[a-f0-9]{32}$' }),
                ),
              },
              { additionalProperties: Type.String({ pattern: '^las:asset:[a-f0-9]{32}$' }) },
            ),
          ),
          createdBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          createdTime: Type.Union([
            Type.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            Type.Null(),
          ]),
          description: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          inputJsonSchema: Type.Optional(Type.Object({})),
          name: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          outputJsonSchema: Type.Optional(Type.Object({})),
          parameters: Type.Object({}),
          timeoutInSeconds: Type.Integer({ minimum: 60, maximum: 1800 }),
          transitionId: Type.Union([
            Type.String({ pattern: '^las:transition:[a-f0-9]{32}$' }),
            Type.String({ pattern: '^las:transition:commons-[0-9A-Za-z-]+$' }),
          ]),
          transitionType: Type.Union([Type.Literal('docker'), Type.Literal('manual')]),
          updatedBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          updatedTime: Type.Union([
            Type.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            Type.Null(),
          ]),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'Transitions', additionalProperties: false },
)

export type Transitions = Static<typeof TransitionsSchema>

export const UserSchema = Type.Object(
  {
    avatar: Type.Optional(Type.Union([Type.String({ maxLength: 131072 }), Type.Null()])),
    createdBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    createdTime: Type.Union([
      Type.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      Type.Null(),
    ]),
    email: Type.String({
      pattern: '^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\\.)+[A-Za-z]{2,}$',
    }),
    metadata: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    profileId: Type.Optional(
      Type.Union([Type.String({ pattern: '^las:profile:[a-f0-9]{32}$' }), Type.Null()]),
    ),
    updatedBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    updatedTime: Type.Union([
      Type.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      Type.Null(),
    ]),
    userId: Type.String({ pattern: '^las:user:[a-f0-9]{32}$' }),
  },
  { ref: 'User', additionalProperties: false },
)

export type User = Static<typeof UserSchema>

export const UsersSchema = Type.Object(
  {
    nextToken: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    users: Type.Array(
      Type.Object(
        {
          avatar: Type.Optional(Type.Union([Type.String({ maxLength: 131072 }), Type.Null()])),
          createdBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          createdTime: Type.Union([
            Type.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            Type.Null(),
          ]),
          email: Type.String({
            pattern: '^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\\.)+[A-Za-z]{2,}$',
          }),
          metadata: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
          name: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
          profileId: Type.Optional(
            Type.Union([Type.String({ pattern: '^las:profile:[a-f0-9]{32}$' }), Type.Null()]),
          ),
          updatedBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          updatedTime: Type.Union([
            Type.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            Type.Null(),
          ]),
          userId: Type.String({ pattern: '^las:user:[a-f0-9]{32}$' }),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'Users', additionalProperties: false },
)

export type Users = Static<typeof UsersSchema>

export const WorkflowSchema = Type.Object(
  {
    completedConfig: Type.Union([
      Type.Object(
        {
          environment: Type.Optional(Type.Record(Type.String(), Type.String())),
          environmentSecrets: Type.Optional(
            Type.Array(Type.String({ pattern: '^las:secret:[a-f0-9]{32}$' })),
          ),
          imageUrl: Type.String(),
          secretId: Type.Optional(Type.String({ pattern: '^las:secret:[a-f0-9]{32}$' })),
        },
        { additionalProperties: false },
      ),
      Type.Null(),
    ]),
    createdBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    createdTime: Type.Union([
      Type.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      Type.Null(),
    ]),
    description: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    errorConfig: Type.Union([
      Type.Object(
        {
          email: Type.Optional(
            Type.String({
              pattern: '^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\\.)+[A-Za-z]{2,}$',
            }),
          ),
          manualRetry: Type.Optional(Type.Boolean()),
        },
        { additionalProperties: false },
      ),
      Type.Null(),
    ]),
    name: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    numberOfRunningExecutions: Type.Integer(),
    updatedBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    updatedTime: Type.Union([
      Type.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      Type.Null(),
    ]),
    workflowId: Type.String({ pattern: '^las:workflow:[a-f0-9]{32}$' }),
  },
  { ref: 'Workflow', additionalProperties: false },
)

export type Workflow = Static<typeof WorkflowSchema>

export const WorkflowExecutionSchema = Type.Object(
  {
    completedBy: Type.Optional(
      Type.Array(
        Type.Union([
          Type.String({ pattern: '^las:user:[a-f0-9]{32}$' }),
          Type.String({ pattern: '^las:app-client:[a-z0-9-_]+$' }),
        ]),
      ),
    ),
    completedTaskLogId: Type.Optional(
      Type.Union([Type.String({ pattern: '^las:log:[a-f0-9]{32}$' }), Type.Null()]),
    ),
    endTime: Type.Union([
      Type.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      Type.Null(),
    ]),
    events: Type.Optional(Type.Array(Type.Object({}))),
    executionId: Type.String({ pattern: '^las:workflow-execution:[a-f0-9]{32}$' }),
    input: Type.Union([Type.Object({}), Type.Null()]),
    logId: Type.Optional(
      Type.Union([Type.String({ pattern: '^las:log:[a-f0-9]{32}$' }), Type.Null()]),
    ),
    output: Type.Union([Type.Object({}), Type.Null()]),
    startTime: Type.Union([
      Type.String({
        pattern:
          '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
      }),
      Type.Null(),
    ]),
    status: Type.Union([
      Type.Literal('running'),
      Type.Literal('succeeded'),
      Type.Literal('failed'),
      Type.Literal('rejected'),
      Type.Literal('retry'),
      Type.Literal('error'),
    ]),
    transitionExecutions: Type.Union([Type.Object({}), Type.Null()]),
    workflowId: Type.String({ pattern: '^las:workflow:[a-f0-9]{32}$' }),
  },
  { ref: 'WorkflowExecution', additionalProperties: false },
)

export type WorkflowExecution = Static<typeof WorkflowExecutionSchema>

export const WorkflowExecutionsSchema = Type.Object(
  {
    executions: Type.Array(
      Type.Object(
        {
          completedBy: Type.Optional(
            Type.Array(
              Type.Union([
                Type.String({ pattern: '^las:user:[a-f0-9]{32}$' }),
                Type.String({ pattern: '^las:app-client:[a-z0-9-_]+$' }),
              ]),
            ),
          ),
          completedTaskLogId: Type.Optional(
            Type.Union([Type.String({ pattern: '^las:log:[a-f0-9]{32}$' }), Type.Null()]),
          ),
          endTime: Type.Union([
            Type.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            Type.Null(),
          ]),
          events: Type.Optional(Type.Array(Type.Object({}))),
          executionId: Type.String({ pattern: '^las:workflow-execution:[a-f0-9]{32}$' }),
          input: Type.Union([Type.Object({}), Type.Null()]),
          logId: Type.Optional(
            Type.Union([Type.String({ pattern: '^las:log:[a-f0-9]{32}$' }), Type.Null()]),
          ),
          output: Type.Union([Type.Object({}), Type.Null()]),
          startTime: Type.Union([
            Type.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            Type.Null(),
          ]),
          status: Type.Union([
            Type.Literal('running'),
            Type.Literal('succeeded'),
            Type.Literal('failed'),
            Type.Literal('rejected'),
            Type.Literal('retry'),
            Type.Literal('error'),
          ]),
          transitionExecutions: Type.Union([Type.Object({}), Type.Null()]),
          workflowId: Type.String({ pattern: '^las:workflow:[a-f0-9]{32}$' }),
        },
        { additionalProperties: false },
      ),
    ),
    nextToken: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    order: Type.Optional(Type.Union([Type.Literal('ascending'), Type.Literal('descending')])),
    sortBy: Type.Optional(Type.Union([Type.Literal('startTime'), Type.Literal('endTime')])),
    status: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('running'),
          Type.Literal('succeeded'),
          Type.Literal('failed'),
          Type.Literal('rejected'),
          Type.Literal('retry'),
          Type.Literal('error'),
        ]),
      ),
    ),
    workflowId: Type.String({ pattern: '^las:workflow:[a-f0-9]{32}$' }),
  },
  { ref: 'WorkflowExecutions', additionalProperties: false },
)

export type WorkflowExecutions = Static<typeof WorkflowExecutionsSchema>

export const WorkflowsSchema = Type.Object(
  {
    nextToken: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
    workflows: Type.Array(
      Type.Object(
        {
          completedConfig: Type.Union([
            Type.Object(
              {
                environment: Type.Optional(Type.Record(Type.String(), Type.String())),
                environmentSecrets: Type.Optional(
                  Type.Array(Type.String({ pattern: '^las:secret:[a-f0-9]{32}$' })),
                ),
                imageUrl: Type.String(),
                secretId: Type.Optional(Type.String({ pattern: '^las:secret:[a-f0-9]{32}$' })),
              },
              { additionalProperties: false },
            ),
            Type.Null(),
          ]),
          createdBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          createdTime: Type.Union([
            Type.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            Type.Null(),
          ]),
          description: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          errorConfig: Type.Union([
            Type.Object(
              {
                email: Type.Optional(
                  Type.String({
                    pattern: '^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\\.)+[A-Za-z]{2,}$',
                  }),
                ),
                manualRetry: Type.Optional(Type.Boolean()),
              },
              { additionalProperties: false },
            ),
            Type.Null(),
          ]),
          name: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          numberOfRunningExecutions: Type.Integer(),
          updatedBy: Type.Union([Type.String({ maxLength: 4096 }), Type.Null()]),
          updatedTime: Type.Union([
            Type.String({
              pattern:
                '^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$',
            }),
            Type.Null(),
          ]),
          workflowId: Type.String({ pattern: '^las:workflow:[a-f0-9]{32}$' }),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'Workflows', additionalProperties: false },
)

export type Workflows = Static<typeof WorkflowsSchema>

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
