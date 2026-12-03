import { Effect, Schema } from 'effect'

export const AppClientSchema = Schema.StructWithRest(
  Schema.Struct({
    appClientId: Schema.String.check(Schema.isPattern(/^las:app-client:[a-z0-9-_]+$/)),
    callbackUrls: Schema.NullOr(
      Schema.Array(Schema.String.check(Schema.isPattern(/^http:\/\/localhost.*|^https:\/\/.*/))),
    ),
    clientId: Schema.String,
    clientSecret: Schema.optionalKey(Schema.String),
    createdBy: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    createdTime: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ),
    ),
    defaultLoginUrl: Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^http:\/\/localhost.*|^https:\/\/.*/)),
    ),
    description: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    hasSecret: Schema.Boolean,
    loginUrls: Schema.NullOr(
      Schema.Array(Schema.String.check(Schema.isPattern(/^http:\/\/localhost.*|^https:\/\/.*/))),
    ),
    logoutUrls: Schema.NullOr(
      Schema.Array(Schema.String.check(Schema.isPattern(/^http:\/\/localhost.*|^https:\/\/.*/))),
    ),
    name: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    updatedBy: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    updatedTime: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'appClientId',
          'callbackUrls',
          'clientId',
          'clientSecret',
          'createdBy',
          'createdTime',
          'defaultLoginUrl',
          'description',
          'hasSecret',
          'loginUrls',
          'logoutUrls',
          'name',
          'updatedBy',
          'updatedTime',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AppClient' })

export type AppClient = Schema.Schema.Type<typeof AppClientSchema>

export const AppClientsSchema = Schema.StructWithRest(
  Schema.Struct({
    appClients: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          appClientId: Schema.String.check(Schema.isPattern(/^las:app-client:[a-z0-9-_]+$/)),
          callbackUrls: Schema.NullOr(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^http:\/\/localhost.*|^https:\/\/.*/)),
            ),
          ),
          clientId: Schema.String,
          clientSecret: Schema.optionalKey(Schema.String),
          createdBy: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          createdTime: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
              ),
            ),
          ),
          defaultLoginUrl: Schema.NullOr(
            Schema.String.check(Schema.isPattern(/^http:\/\/localhost.*|^https:\/\/.*/)),
          ),
          description: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          hasSecret: Schema.Boolean,
          loginUrls: Schema.NullOr(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^http:\/\/localhost.*|^https:\/\/.*/)),
            ),
          ),
          logoutUrls: Schema.NullOr(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^http:\/\/localhost.*|^https:\/\/.*/)),
            ),
          ),
          name: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          updatedBy: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          updatedTime: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
              ),
            ),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'appClientId',
              'callbackUrls',
              'clientId',
              'clientSecret',
              'createdBy',
              'createdTime',
              'defaultLoginUrl',
              'description',
              'hasSecret',
              'loginUrls',
              'logoutUrls',
              'name',
              'updatedBy',
              'updatedTime',
            ].includes(key),
          ),
        ),
      ),
    ),
    nextToken: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['appClients', 'nextToken'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AppClients' })

export type AppClients = Schema.Schema.Type<typeof AppClientsSchema>

export const AssetSchema = Schema.StructWithRest(
  Schema.Struct({
    assetId: Schema.String.check(Schema.isPattern(/^las:asset:[a-f0-9]{32}$/)),
    content: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
    contentMD5: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    createdBy: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    createdTime: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ),
    ),
    description: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    name: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    updatedBy: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    updatedTime: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'assetId',
          'content',
          'contentMD5',
          'createdBy',
          'createdTime',
          'description',
          'name',
          'updatedBy',
          'updatedTime',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Asset' })

export type Asset = Schema.Schema.Type<typeof AssetSchema>

export const AssetsSchema = Schema.StructWithRest(
  Schema.Struct({
    assets: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          assetId: Schema.String.check(Schema.isPattern(/^las:asset:[a-f0-9]{32}$/)),
          content: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          contentMD5: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          createdBy: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          createdTime: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
              ),
            ),
          ),
          description: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          name: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          updatedBy: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          updatedTime: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
              ),
            ),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'assetId',
              'content',
              'contentMD5',
              'createdBy',
              'createdTime',
              'description',
              'name',
              'updatedBy',
              'updatedTime',
            ].includes(key),
          ),
        ),
      ),
    ),
    nextToken: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['assets', 'nextToken'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Assets' })

export type Assets = Schema.Schema.Type<typeof AssetsSchema>

export const DataBundleSchema = Schema.StructWithRest(
  Schema.Struct({
    createdBy: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    createdTime: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ),
    ),
    dataBundleId: Schema.String.check(Schema.isPattern(/^las:model-data-bundle:[a-f0-9]{32}$/)),
    datasets: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          containsPersonallyIdentifiableInformation: Schema.Boolean,
          createdBy: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
          createdTime: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
                ),
              ),
            ),
          ),
          datasetId: Schema.String.check(Schema.isPattern(/^las:dataset:[a-f0-9]{32}$/)),
          description: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          groundTruthSummary: Schema.optionalKey(Schema.Struct({})),
          metadata: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
          numberOfDocuments: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          retentionInDays: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1825),
          ),
          storageLocation: Schema.Literal('EU'),
          updatedBy: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
          updatedTime: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
                ),
              ),
            ),
          ),
          version: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'containsPersonallyIdentifiableInformation',
              'createdBy',
              'createdTime',
              'datasetId',
              'description',
              'groundTruthSummary',
              'metadata',
              'name',
              'numberOfDocuments',
              'retentionInDays',
              'storageLocation',
              'updatedBy',
              'updatedTime',
              'version',
            ].includes(key),
          ),
        ),
      ),
    ),
    description: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    modelId: Schema.String.check(Schema.isPattern(/^las:model:[a-z0-9-_]+$/)),
    name: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    retentionInDays: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
    ),
    status: Schema.Literals(['running', 'succeeded', 'failed']),
    summary: Schema.NullOr(Schema.Struct({})),
    updatedBy: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    updatedTime: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'createdBy',
          'createdTime',
          'dataBundleId',
          'datasets',
          'description',
          'modelId',
          'name',
          'retentionInDays',
          'status',
          'summary',
          'updatedBy',
          'updatedTime',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'DataBundle' })

export type DataBundle = Schema.Schema.Type<typeof DataBundleSchema>

export const DataBundlesSchema = Schema.StructWithRest(
  Schema.Struct({
    dataBundles: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          createdBy: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          createdTime: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
              ),
            ),
          ),
          dataBundleId: Schema.String.check(
            Schema.isPattern(/^las:model-data-bundle:[a-f0-9]{32}$/),
          ),
          datasets: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                containsPersonallyIdentifiableInformation: Schema.Boolean,
                createdBy: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 4096, {
                        expected: 'a string of at most 4096 characters',
                      }),
                    ),
                  ),
                ),
                createdTime: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
                      ),
                    ),
                  ),
                ),
                datasetId: Schema.String.check(Schema.isPattern(/^las:dataset:[a-f0-9]{32}$/)),
                description: Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 4096, {
                      expected: 'a string of at most 4096 characters',
                    }),
                  ),
                ),
                groundTruthSummary: Schema.optionalKey(Schema.Struct({})),
                metadata: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
                name: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 4096, {
                        expected: 'a string of at most 4096 characters',
                      }),
                    ),
                  ),
                ),
                numberOfDocuments: Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0),
                ),
                retentionInDays: Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1825),
                ),
                storageLocation: Schema.Literal('EU'),
                updatedBy: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 4096, {
                        expected: 'a string of at most 4096 characters',
                      }),
                    ),
                  ),
                ),
                updatedTime: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
                      ),
                    ),
                  ),
                ),
                version: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'containsPersonallyIdentifiableInformation',
                    'createdBy',
                    'createdTime',
                    'datasetId',
                    'description',
                    'groundTruthSummary',
                    'metadata',
                    'name',
                    'numberOfDocuments',
                    'retentionInDays',
                    'storageLocation',
                    'updatedBy',
                    'updatedTime',
                    'version',
                  ].includes(key),
                ),
              ),
            ),
          ),
          description: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          modelId: Schema.String.check(Schema.isPattern(/^las:model:[a-z0-9-_]+$/)),
          name: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          retentionInDays: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          status: Schema.Literals(['running', 'succeeded', 'failed']),
          summary: Schema.NullOr(Schema.Struct({})),
          updatedBy: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          updatedTime: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
              ),
            ),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'createdBy',
              'createdTime',
              'dataBundleId',
              'datasets',
              'description',
              'modelId',
              'name',
              'retentionInDays',
              'status',
              'summary',
              'updatedBy',
              'updatedTime',
            ].includes(key),
          ),
        ),
      ),
    ),
    nextToken: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    status: Schema.optionalKey(Schema.Array(Schema.Literals(['running', 'succeeded', 'failed']))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['dataBundles', 'nextToken', 'status'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DataBundles' })

export type DataBundles = Schema.Schema.Type<typeof DataBundlesSchema>

export const DatasetSchema = Schema.StructWithRest(
  Schema.Struct({
    containsPersonallyIdentifiableInformation: Schema.Boolean,
    createdBy: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    createdTime: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ),
    ),
    datasetId: Schema.String.check(Schema.isPattern(/^las:dataset:[a-f0-9]{32}$/)),
    description: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    groundTruthSummary: Schema.Struct({}),
    metadata: Schema.NullOr(Schema.Struct({})),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    numberOfDocuments: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    retentionInDays: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1825),
    ),
    storageLocation: Schema.Literal('EU'),
    updatedBy: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    updatedTime: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ),
    ),
    version: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'containsPersonallyIdentifiableInformation',
          'createdBy',
          'createdTime',
          'datasetId',
          'description',
          'groundTruthSummary',
          'metadata',
          'name',
          'numberOfDocuments',
          'retentionInDays',
          'storageLocation',
          'updatedBy',
          'updatedTime',
          'version',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Dataset' })

export type Dataset = Schema.Schema.Type<typeof DatasetSchema>

export const DatasetsSchema = Schema.StructWithRest(
  Schema.Struct({
    datasets: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          containsPersonallyIdentifiableInformation: Schema.Boolean,
          createdBy: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          createdTime: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
              ),
            ),
          ),
          datasetId: Schema.String.check(Schema.isPattern(/^las:dataset:[a-f0-9]{32}$/)),
          description: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          groundTruthSummary: Schema.Struct({}),
          metadata: Schema.NullOr(Schema.Struct({})),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
          numberOfDocuments: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          retentionInDays: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1825),
          ),
          storageLocation: Schema.Literal('EU'),
          updatedBy: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          updatedTime: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
              ),
            ),
          ),
          version: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'containsPersonallyIdentifiableInformation',
              'createdBy',
              'createdTime',
              'datasetId',
              'description',
              'groundTruthSummary',
              'metadata',
              'name',
              'numberOfDocuments',
              'retentionInDays',
              'storageLocation',
              'updatedBy',
              'updatedTime',
              'version',
            ].includes(key),
          ),
        ),
      ),
    ),
    nextToken: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['datasets', 'nextToken'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Datasets' })

export type Datasets = Schema.Schema.Type<typeof DatasetsSchema>

export const DeploymentEnvironmentSchema = Schema.StructWithRest(
  Schema.Struct({
    deploymentEnvironmentId: Schema.String.check(
      Schema.isPattern(/^las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/),
    ),
    description: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    modelDeploymentUnits: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    name: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    organizationId: Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^las:organization:[a-z0-9-_]+$/)),
    ),
    status: Schema.Literals(['available', 'unavailable']),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'deploymentEnvironmentId',
          'description',
          'modelDeploymentUnits',
          'name',
          'organizationId',
          'status',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'DeploymentEnvironment' })

export type DeploymentEnvironment = Schema.Schema.Type<typeof DeploymentEnvironmentSchema>

export const DeploymentEnvironmentsSchema = Schema.StructWithRest(
  Schema.Struct({
    deploymentEnvironments: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          deploymentEnvironmentId: Schema.String.check(
            Schema.isPattern(/^las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/),
          ),
          description: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          modelDeploymentUnits: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ),
          name: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          organizationId: Schema.NullOr(
            Schema.String.check(Schema.isPattern(/^las:organization:[a-z0-9-_]+$/)),
          ),
          status: Schema.Literals(['available', 'unavailable']),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'deploymentEnvironmentId',
              'description',
              'modelDeploymentUnits',
              'name',
              'organizationId',
              'status',
            ].includes(key),
          ),
        ),
      ),
    ),
    nextToken: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['deploymentEnvironments', 'nextToken'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DeploymentEnvironments' })

export type DeploymentEnvironments = Schema.Schema.Type<typeof DeploymentEnvironmentsSchema>

type GroundTruthListType =
  | readonly {
      label: string
      value: string | ({ [key: string]: unknown } | null) | boolean | number | GroundTruthListType
    }[]
  | readonly (readonly {
      label: string
      value: string | ({ [key: string]: unknown } | null) | boolean | number | GroundTruthListType
    }[])[]

export const GroundTruthListSchema: Schema.Codec<GroundTruthListType, unknown> = Schema.Union([
  Schema.Array(
    Schema.StructWithRest(
      Schema.Struct({
        label: Schema.String.check(
          Schema.isPattern(/^[0-9A-Za-z-_]+$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 36, {
            expected: 'a string of at most 36 characters',
          }),
        ),
        value: Schema.Union([
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 512, {
              expected: 'a string of at most 512 characters',
            }),
          ),
          Schema.NullOr(Schema.Unknown),
          Schema.Boolean,
          Schema.Number,
          Schema.suspend(() => GroundTruthListSchema),
        ]),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['label', 'value'].includes(key)),
      ),
    ),
  ),
  Schema.Array(
    Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          label: Schema.String.check(
            Schema.isPattern(/^[0-9A-Za-z-_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ),
          value: Schema.Union([
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 512, {
                expected: 'a string of at most 512 characters',
              }),
            ),
            Schema.NullOr(Schema.Unknown),
            Schema.Boolean,
            Schema.Number,
            Schema.suspend(() => GroundTruthListSchema),
          ]),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['label', 'value'].includes(key)),
        ),
      ),
    ),
  ),
]).annotate({ identifier: 'groundTruthList' })

export type GroundTruthList = Schema.Schema.Type<typeof GroundTruthListSchema>

export const DocumentSchema = Schema.StructWithRest(
  Schema.Struct({
    consentId: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^las:consent:[a-f0-9]{32}$/)),
    ),
    content: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
    contentMD5: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    contentType: Schema.Literals(['application/pdf', 'image/jpeg', 'image/png', 'image/tiff']),
    createdBy: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    createdTime: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ),
    ),
    datasetId: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^las:dataset:[a-f0-9]{32}$/)),
    ),
    description: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    documentId: Schema.String.check(Schema.isPattern(/^las:document:[a-f0-9]{32}$/)),
    groundTruth: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            label: Schema.String.check(
              Schema.isPattern(/^[0-9A-Za-z-_]+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ),
            value: Schema.Union([
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 0, {
                    expected: 'a string of at least 0 characters',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 512, {
                    expected: 'a string of at most 512 characters',
                  }),
                ),
              ),
              Schema.NullOr(Schema.Boolean),
              Schema.NullOr(Schema.Number),
              Schema.NullOr(GroundTruthListSchema),
            ]),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['label', 'value'].includes(key)),
          ),
        ),
      ),
    ),
    metadata: Schema.NullOr(Schema.Struct({})),
    name: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    retentionInDays: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
    updatedBy: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    updatedTime: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'consentId',
          'content',
          'contentMD5',
          'contentType',
          'createdBy',
          'createdTime',
          'datasetId',
          'description',
          'documentId',
          'groundTruth',
          'metadata',
          'name',
          'retentionInDays',
          'updatedBy',
          'updatedTime',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Document' })

export type Document = Schema.Schema.Type<typeof DocumentSchema>

export const DocumentsSchema = Schema.StructWithRest(
  Schema.Struct({
    consentId: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isPattern(/^las:consent:[a-f0-9]{32}$/))),
    ),
    datasetId: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isPattern(/^las:dataset:[a-f0-9]{32}$/))),
    ),
    documents: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          consentId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^las:consent:[a-f0-9]{32}$/)),
          ),
          content: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          contentMD5: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          contentType: Schema.Literals([
            'application/pdf',
            'image/jpeg',
            'image/png',
            'image/tiff',
          ]),
          createdBy: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          createdTime: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
              ),
            ),
          ),
          datasetId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^las:dataset:[a-f0-9]{32}$/)),
          ),
          description: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          documentId: Schema.String.check(Schema.isPattern(/^las:document:[a-f0-9]{32}$/)),
          groundTruth: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  label: Schema.String.check(
                    Schema.isPattern(/^[0-9A-Za-z-_]+$/),
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 36, {
                      expected: 'a string of at most 36 characters',
                    }),
                  ),
                  value: Schema.Union([
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 0, {
                          expected: 'a string of at least 0 characters',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 512, {
                          expected: 'a string of at most 512 characters',
                        }),
                      ),
                    ),
                    Schema.NullOr(Schema.Boolean),
                    Schema.NullOr(Schema.Number),
                    Schema.NullOr(GroundTruthListSchema),
                  ]),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['label', 'value'].includes(key)),
                ),
              ),
            ),
          ),
          metadata: Schema.NullOr(Schema.Struct({})),
          name: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          retentionInDays: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          updatedBy: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          updatedTime: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
              ),
            ),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'consentId',
              'content',
              'contentMD5',
              'contentType',
              'createdBy',
              'createdTime',
              'datasetId',
              'description',
              'documentId',
              'groundTruth',
              'metadata',
              'name',
              'retentionInDays',
              'updatedBy',
              'updatedTime',
            ].includes(key),
          ),
        ),
      ),
    ),
    nextToken: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    order: Schema.optionalKey(Schema.Literals(['ascending', 'descending'])),
    sortBy: Schema.optionalKey(Schema.Literal('createdTime')),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['consentId', 'datasetId', 'documents', 'nextToken', 'order', 'sortBy'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Documents' })

export type Documents = Schema.Schema.Type<typeof DocumentsSchema>

export const EmptySchema = Schema.Struct({}).annotate({ identifier: 'Empty' })

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const ErrorSchema = Schema.Struct({ message: Schema.optionalKey(Schema.String) }).annotate({
  identifier: 'Error',
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const LogSchema = Schema.StructWithRest(
  Schema.Struct({
    events: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
    logId: Schema.String.check(Schema.isPattern(/^las:log:[a-f0-9]{32}$/)),
    startTime: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ),
    ),
    transitionExecutionId: Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^las:transition-execution:[a-f0-9]{32}$/)),
    ),
    transitionId: Schema.NullOr(
      Schema.Union([
        Schema.String.check(Schema.isPattern(/^las:transition:[a-f0-9]{32}$/)),
        Schema.String.check(Schema.isPattern(/^las:transition:commons-[0-9A-Za-z-]+$/)),
      ]),
    ),
    workflowExecutionId: Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^las:workflow-execution:[a-f0-9]{32}$/)),
    ),
    workflowId: Schema.NullOr(Schema.String.check(Schema.isPattern(/^las:workflow:[a-f0-9]{32}$/))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'events',
          'logId',
          'startTime',
          'transitionExecutionId',
          'transitionId',
          'workflowExecutionId',
          'workflowId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Log' })

export type Log = Schema.Schema.Type<typeof LogSchema>

export const LogsSchema = Schema.StructWithRest(
  Schema.Struct({
    logs: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          events: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          logId: Schema.String.check(Schema.isPattern(/^las:log:[a-f0-9]{32}$/)),
          startTime: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
              ),
            ),
          ),
          transitionExecutionId: Schema.NullOr(
            Schema.String.check(Schema.isPattern(/^las:transition-execution:[a-f0-9]{32}$/)),
          ),
          transitionId: Schema.NullOr(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^las:transition:[a-f0-9]{32}$/)),
              Schema.String.check(Schema.isPattern(/^las:transition:commons-[0-9A-Za-z-]+$/)),
            ]),
          ),
          workflowExecutionId: Schema.NullOr(
            Schema.String.check(Schema.isPattern(/^las:workflow-execution:[a-f0-9]{32}$/)),
          ),
          workflowId: Schema.NullOr(
            Schema.String.check(Schema.isPattern(/^las:workflow:[a-f0-9]{32}$/)),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'events',
              'logId',
              'startTime',
              'transitionExecutionId',
              'transitionId',
              'workflowExecutionId',
              'workflowId',
            ].includes(key),
          ),
        ),
      ),
    ),
    nextToken: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    order: Schema.optionalKey(Schema.Literals(['ascending', 'descending'])),
    transitionExecutionId: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^las:transition-execution:[a-f0-9]{32}$/)),
    ),
    transitionId: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(Schema.isPattern(/^las:transition:[a-f0-9]{32}$/)),
        Schema.String.check(Schema.isPattern(/^las:transition:commons-[0-9A-Za-z-]+$/)),
      ]),
    ),
    workflowExecutionId: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^las:workflow-execution:[a-f0-9]{32}$/)),
    ),
    workflowId: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^las:workflow:[a-f0-9]{32}$/)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'logs',
          'nextToken',
          'order',
          'transitionExecutionId',
          'transitionId',
          'workflowExecutionId',
          'workflowId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Logs' })

export type Logs = Schema.Schema.Type<typeof LogsSchema>

export const ModelSchema = Schema.StructWithRest(
  Schema.Struct({
    createdBy: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    createdTime: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ),
    ),
    description: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    fieldConfig: Schema.NullOr(
      Schema.Record(
        Schema.String,
        Schema.Union([
          Schema.Struct({
            description: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 4096, {
                    expected: 'a string of at most 4096 characters',
                  }),
                ),
              ),
            ),
            enum: Schema.optionalKey(
              Schema.Array(
                Schema.String.check(
                  Schema.isPattern(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 512, {
                    expected: 'a string of at most 512 characters',
                  }),
                ),
              ).check(Schema.isMinLength(1), Schema.isMaxLength(500), Schema.isUnique()),
            ),
            maxLength: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(512),
              ),
            ),
            type: Schema.Literals(['amount', 'date', 'digits', 'enum', 'numeric', 'string']),
          }),
          Schema.Struct({
            fields: Schema.Record(
              Schema.String,
              Schema.Struct({
                description: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 4096, {
                        expected: 'a string of at most 4096 characters',
                      }),
                    ),
                  ),
                ),
                enum: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.check(
                      Schema.isPattern(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/),
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 512, {
                        expected: 'a string of at most 512 characters',
                      }),
                    ),
                  ).check(Schema.isMinLength(1), Schema.isMaxLength(500), Schema.isUnique()),
                ),
                maxLength: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1),
                    Schema.isLessThanOrEqualTo(512),
                  ),
                ),
                type: Schema.Literals(['amount', 'date', 'digits', 'enum', 'numeric', 'string']),
              }),
            ),
            type: Schema.Literal('lines'),
          }),
        ]),
      ),
    ),
    height: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(97),
      Schema.isLessThanOrEqualTo(1921),
    ),
    metadata: Schema.NullOr(Schema.Struct({})),
    modelId: Schema.String.check(Schema.isPattern(/^las:model:[a-z0-9-_]+$/)),
    name: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    numberOfDataBundles: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    numberOfRunningTrainings: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    organizationId: Schema.String.check(Schema.isPattern(/^las:organization:[a-z0-9-_]+$/)),
    postprocessConfig: Schema.optionalKey(
      Schema.Union([
        Schema.StructWithRest(Schema.Struct({ strategy: Schema.Literal('BEST_FIRST') }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['strategy'].includes(key)),
          ),
        ),
        Schema.StructWithRest(
          Schema.Struct({
            parameters: Schema.Struct({
              collapse: Schema.optionalKey(Schema.Boolean),
              n: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(3),
              ),
            }),
            strategy: Schema.Literal('BEST_N_PAGES'),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['parameters', 'strategy'].includes(key)),
          ),
        ),
      ]),
    ),
    preprocessConfig: Schema.StructWithRest(
      Schema.Struct({
        autoRotate: Schema.Boolean,
        imageQuality: Schema.Literals(['LOW', 'HIGH']),
        maxPages: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(3),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['autoRotate', 'imageQuality', 'maxPages'].includes(key)),
      ),
    ),
    status: Schema.Literals(['active', 'inactive']),
    trainingId: Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^las:model-training:[a-f0-9]{32}$/)),
    ),
    updatedBy: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    updatedTime: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ),
    ),
    width: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(97),
      Schema.isLessThanOrEqualTo(1921),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'createdBy',
          'createdTime',
          'description',
          'fieldConfig',
          'height',
          'metadata',
          'modelId',
          'name',
          'numberOfDataBundles',
          'numberOfRunningTrainings',
          'organizationId',
          'postprocessConfig',
          'preprocessConfig',
          'status',
          'trainingId',
          'updatedBy',
          'updatedTime',
          'width',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Model' })

export type Model = Schema.Schema.Type<typeof ModelSchema>

export const ModelsSchema = Schema.StructWithRest(
  Schema.Struct({
    models: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          createdBy: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          createdTime: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
              ),
            ),
          ),
          description: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          fieldConfig: Schema.NullOr(
            Schema.Record(
              Schema.String,
              Schema.Union([
                Schema.Struct({
                  description: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 4096, {
                          expected: 'a string of at most 4096 characters',
                        }),
                      ),
                    ),
                  ),
                  enum: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.check(
                        Schema.isPattern(
                          /^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/,
                        ),
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 512, {
                          expected: 'a string of at most 512 characters',
                        }),
                      ),
                    ).check(Schema.isMinLength(1), Schema.isMaxLength(500), Schema.isUnique()),
                  ),
                  maxLength: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(512),
                    ),
                  ),
                  type: Schema.Literals(['amount', 'date', 'digits', 'enum', 'numeric', 'string']),
                }),
                Schema.Struct({
                  fields: Schema.Record(
                    Schema.String,
                    Schema.Struct({
                      description: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 4096, {
                              expected: 'a string of at most 4096 characters',
                            }),
                          ),
                        ),
                      ),
                      enum: Schema.optionalKey(
                        Schema.Array(
                          Schema.String.check(
                            Schema.isPattern(
                              /^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/,
                            ),
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 512, {
                              expected: 'a string of at most 512 characters',
                            }),
                          ),
                        ).check(Schema.isMinLength(1), Schema.isMaxLength(500), Schema.isUnique()),
                      ),
                      maxLength: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1),
                          Schema.isLessThanOrEqualTo(512),
                        ),
                      ),
                      type: Schema.Literals([
                        'amount',
                        'date',
                        'digits',
                        'enum',
                        'numeric',
                        'string',
                      ]),
                    }),
                  ),
                  type: Schema.Literal('lines'),
                }),
              ]),
            ),
          ),
          height: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(97),
            Schema.isLessThanOrEqualTo(1921),
          ),
          metadata: Schema.NullOr(Schema.Struct({})),
          modelId: Schema.String.check(Schema.isPattern(/^las:model:[a-z0-9-_]+$/)),
          name: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          numberOfDataBundles: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ),
          numberOfRunningTrainings: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ),
          organizationId: Schema.String.check(Schema.isPattern(/^las:organization:[a-z0-9-_]+$/)),
          postprocessConfig: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(Schema.Struct({ strategy: Schema.Literal('BEST_FIRST') }), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['strategy'].includes(key)),
                ),
              ),
              Schema.StructWithRest(
                Schema.Struct({
                  parameters: Schema.Struct({
                    collapse: Schema.optionalKey(Schema.Boolean),
                    n: Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(3),
                    ),
                  }),
                  strategy: Schema.Literal('BEST_N_PAGES'),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['parameters', 'strategy'].includes(key)),
                ),
              ),
            ]),
          ),
          preprocessConfig: Schema.StructWithRest(
            Schema.Struct({
              autoRotate: Schema.Boolean,
              imageQuality: Schema.Literals(['LOW', 'HIGH']),
              maxPages: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(3),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['autoRotate', 'imageQuality', 'maxPages'].includes(key),
              ),
            ),
          ),
          status: Schema.Literals(['active', 'inactive']),
          trainingId: Schema.NullOr(
            Schema.String.check(Schema.isPattern(/^las:model-training:[a-f0-9]{32}$/)),
          ),
          updatedBy: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          updatedTime: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
              ),
            ),
          ),
          width: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(97),
            Schema.isLessThanOrEqualTo(1921),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'createdBy',
              'createdTime',
              'description',
              'fieldConfig',
              'height',
              'metadata',
              'modelId',
              'name',
              'numberOfDataBundles',
              'numberOfRunningTrainings',
              'organizationId',
              'postprocessConfig',
              'preprocessConfig',
              'status',
              'trainingId',
              'updatedBy',
              'updatedTime',
              'width',
            ].includes(key),
          ),
        ),
      ),
    ),
    nextToken: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['models', 'nextToken'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Models' })

export type Models = Schema.Schema.Type<typeof ModelsSchema>

export const OrganizationSchema = Schema.StructWithRest(
  Schema.Struct({
    clientId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isPattern(/^[0-9a-z]+$/))),
    ),
    deploymentsAllowed: Schema.optionalKey(Schema.Struct({})),
    deploymentsCreated: Schema.optionalKey(Schema.Struct({})),
    description: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    documentRetentionInDays: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
    monthlyNumberOfActiveModelsUsed: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
    ),
    monthlyNumberOfDataBundlesAllowed: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
    ),
    monthlyNumberOfDataBundlesCreated: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
    ),
    monthlyNumberOfDocumentsAllowed: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
    ),
    monthlyNumberOfDocumentsCreated: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
    ),
    monthlyNumberOfFieldPredictionsUsed: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
    ),
    monthlyNumberOfGpuHoursUsed: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
    monthlyNumberOfModelDeploymentUnitsUsed: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    ),
    monthlyNumberOfPredictionsAllowed: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
    ),
    monthlyNumberOfPredictionsCreated: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
    ),
    monthlyNumberOfTrainingsAllowed: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
    ),
    monthlyNumberOfTrainingsCreated: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
    ),
    monthlyNumberOfTransitionExecutionsAllowed: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
    ),
    monthlyNumberOfTransitionExecutionsCreated: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
    ),
    monthlyNumberOfWorkflowExecutionsAllowed: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
    ),
    monthlyNumberOfWorkflowExecutionsCreated: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
    ),
    monthlyUsageSummary: Schema.Struct({}),
    name: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    numberOfAppClientsAllowed: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
    ),
    numberOfAppClientsCreated: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
    ),
    numberOfAssetsAllowed: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    numberOfAssetsCreated: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    numberOfDatasetsAllowed: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    ),
    numberOfDatasetsCreated: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    ),
    numberOfModelsAllowed: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    numberOfModelsCreated: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    numberOfSecretsAllowed: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    numberOfSecretsCreated: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    numberOfTransitionsAllowed: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
    ),
    numberOfTransitionsCreated: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
    ),
    numberOfUsersAllowed: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    numberOfUsersCreated: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    numberOfWorkflowsAllowed: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    numberOfWorkflowsCreated: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    organizationId: Schema.String.check(Schema.isPattern(/^las:organization:[a-z0-9-_]+$/)),
    paymentMethodId: Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^las:payment-method:[a-f0-9]{32}$/)),
    ),
    planId: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(|las:organization:[a-z0-9-_]+\/)las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/,
        ),
      ),
    ),
    updatedBy: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    updatedTime: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'clientId',
          'deploymentsAllowed',
          'deploymentsCreated',
          'description',
          'documentRetentionInDays',
          'monthlyNumberOfActiveModelsUsed',
          'monthlyNumberOfDataBundlesAllowed',
          'monthlyNumberOfDataBundlesCreated',
          'monthlyNumberOfDocumentsAllowed',
          'monthlyNumberOfDocumentsCreated',
          'monthlyNumberOfFieldPredictionsUsed',
          'monthlyNumberOfGpuHoursUsed',
          'monthlyNumberOfModelDeploymentUnitsUsed',
          'monthlyNumberOfPredictionsAllowed',
          'monthlyNumberOfPredictionsCreated',
          'monthlyNumberOfTrainingsAllowed',
          'monthlyNumberOfTrainingsCreated',
          'monthlyNumberOfTransitionExecutionsAllowed',
          'monthlyNumberOfTransitionExecutionsCreated',
          'monthlyNumberOfWorkflowExecutionsAllowed',
          'monthlyNumberOfWorkflowExecutionsCreated',
          'monthlyUsageSummary',
          'name',
          'numberOfAppClientsAllowed',
          'numberOfAppClientsCreated',
          'numberOfAssetsAllowed',
          'numberOfAssetsCreated',
          'numberOfDatasetsAllowed',
          'numberOfDatasetsCreated',
          'numberOfModelsAllowed',
          'numberOfModelsCreated',
          'numberOfSecretsAllowed',
          'numberOfSecretsCreated',
          'numberOfTransitionsAllowed',
          'numberOfTransitionsCreated',
          'numberOfUsersAllowed',
          'numberOfUsersCreated',
          'numberOfWorkflowsAllowed',
          'numberOfWorkflowsCreated',
          'organizationId',
          'paymentMethodId',
          'planId',
          'updatedBy',
          'updatedTime',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Organization' })

export type Organization = Schema.Schema.Type<typeof OrganizationSchema>

export const OrganizationsSchema = Schema.StructWithRest(
  Schema.Struct({
    nextToken: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    organizations: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          clientId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isPattern(/^[0-9a-z]+$/))),
          ),
          deploymentsAllowed: Schema.optionalKey(Schema.Struct({})),
          deploymentsCreated: Schema.optionalKey(Schema.Struct({})),
          description: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          documentRetentionInDays: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
          ),
          monthlyNumberOfActiveModelsUsed: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ),
          monthlyNumberOfDataBundlesAllowed: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ),
          monthlyNumberOfDataBundlesCreated: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ),
          monthlyNumberOfDocumentsAllowed: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ),
          monthlyNumberOfDocumentsCreated: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ),
          monthlyNumberOfFieldPredictionsUsed: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ),
          monthlyNumberOfGpuHoursUsed: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
          monthlyNumberOfModelDeploymentUnitsUsed: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          monthlyNumberOfPredictionsAllowed: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ),
          monthlyNumberOfPredictionsCreated: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ),
          monthlyNumberOfTrainingsAllowed: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ),
          monthlyNumberOfTrainingsCreated: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ),
          monthlyNumberOfTransitionExecutionsAllowed: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ),
          monthlyNumberOfTransitionExecutionsCreated: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ),
          monthlyNumberOfWorkflowExecutionsAllowed: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ),
          monthlyNumberOfWorkflowExecutionsCreated: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ),
          monthlyUsageSummary: Schema.Struct({}),
          name: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          numberOfAppClientsAllowed: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ),
          numberOfAppClientsCreated: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ),
          numberOfAssetsAllowed: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ),
          numberOfAssetsCreated: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ),
          numberOfDatasetsAllowed: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          numberOfDatasetsCreated: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          numberOfModelsAllowed: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ),
          numberOfModelsCreated: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ),
          numberOfSecretsAllowed: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ),
          numberOfSecretsCreated: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ),
          numberOfTransitionsAllowed: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ),
          numberOfTransitionsCreated: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ),
          numberOfUsersAllowed: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ),
          numberOfUsersCreated: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ),
          numberOfWorkflowsAllowed: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ),
          numberOfWorkflowsCreated: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ),
          organizationId: Schema.String.check(Schema.isPattern(/^las:organization:[a-z0-9-_]+$/)),
          paymentMethodId: Schema.NullOr(
            Schema.String.check(Schema.isPattern(/^las:payment-method:[a-f0-9]{32}$/)),
          ),
          planId: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(|las:organization:[a-z0-9-_]+\/)las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/,
              ),
            ),
          ),
          updatedBy: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          updatedTime: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
              ),
            ),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'clientId',
              'deploymentsAllowed',
              'deploymentsCreated',
              'description',
              'documentRetentionInDays',
              'monthlyNumberOfActiveModelsUsed',
              'monthlyNumberOfDataBundlesAllowed',
              'monthlyNumberOfDataBundlesCreated',
              'monthlyNumberOfDocumentsAllowed',
              'monthlyNumberOfDocumentsCreated',
              'monthlyNumberOfFieldPredictionsUsed',
              'monthlyNumberOfGpuHoursUsed',
              'monthlyNumberOfModelDeploymentUnitsUsed',
              'monthlyNumberOfPredictionsAllowed',
              'monthlyNumberOfPredictionsCreated',
              'monthlyNumberOfTrainingsAllowed',
              'monthlyNumberOfTrainingsCreated',
              'monthlyNumberOfTransitionExecutionsAllowed',
              'monthlyNumberOfTransitionExecutionsCreated',
              'monthlyNumberOfWorkflowExecutionsAllowed',
              'monthlyNumberOfWorkflowExecutionsCreated',
              'monthlyUsageSummary',
              'name',
              'numberOfAppClientsAllowed',
              'numberOfAppClientsCreated',
              'numberOfAssetsAllowed',
              'numberOfAssetsCreated',
              'numberOfDatasetsAllowed',
              'numberOfDatasetsCreated',
              'numberOfModelsAllowed',
              'numberOfModelsCreated',
              'numberOfSecretsAllowed',
              'numberOfSecretsCreated',
              'numberOfTransitionsAllowed',
              'numberOfTransitionsCreated',
              'numberOfUsersAllowed',
              'numberOfUsersCreated',
              'numberOfWorkflowsAllowed',
              'numberOfWorkflowsCreated',
              'organizationId',
              'paymentMethodId',
              'planId',
              'updatedBy',
              'updatedTime',
            ].includes(key),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['nextToken', 'organizations'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Organizations' })

export type Organizations = Schema.Schema.Type<typeof OrganizationsSchema>

export const PatchAppClientIdSchema = Schema.StructWithRest(
  Schema.Struct({
    defaultLoginUrl: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^http:\/\/localhost.*|^https:\/\/.*/)),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    loginUrls: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isPattern(/^http:\/\/localhost.*|^https:\/\/.*/))),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 1),
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['defaultLoginUrl', 'description', 'loginUrls', 'name'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PatchAppClientId' })

export type PatchAppClientId = Schema.Schema.Type<typeof PatchAppClientIdSchema>

export const PatchAssetIdSchema = Schema.StructWithRest(
  Schema.Struct({
    content: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 1),
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['content', 'description', 'name'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PatchAssetId' })

export type PatchAssetId = Schema.Schema.Type<typeof PatchAssetIdSchema>

export const PatchDataBundleIdSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 1),
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'name'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PatchDataBundleId' })

export type PatchDataBundleId = Schema.Schema.Type<typeof PatchDataBundleIdSchema>

export const PatchDatasetIdSchema = Schema.StructWithRest(
  Schema.Struct({
    containsPersonallyIdentifiableInformation: Schema.optionalKey(Schema.Boolean),
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    metadata: Schema.optionalKey(Schema.Struct({})),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    retentionInDays: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 1),
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'containsPersonallyIdentifiableInformation',
          'description',
          'metadata',
          'name',
          'retentionInDays',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PatchDatasetId' })

export type PatchDatasetId = Schema.Schema.Type<typeof PatchDatasetIdSchema>

export const PatchDocumentIdSchema = Schema.StructWithRest(
  Schema.Struct({
    datasetId: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^las:dataset:[a-f0-9]{32}$/)),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    groundTruth: Schema.optionalKey(
      Schema.NullOr(
        Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              label: Schema.String.check(
                Schema.isPattern(/^[0-9A-Za-z-_]+$/),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 36, {
                  expected: 'a string of at most 36 characters',
                }),
              ),
              value: Schema.Union([
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 0, {
                      expected: 'a string of at least 0 characters',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 512, {
                      expected: 'a string of at most 512 characters',
                    }),
                  ),
                ),
                Schema.NullOr(Schema.Boolean),
                Schema.NullOr(Schema.Number),
                Schema.NullOr(GroundTruthListSchema),
              ]),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['label', 'value'].includes(key)),
            ),
          ),
        ),
      ),
    ),
    metadata: Schema.optionalKey(Schema.Struct({})),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    retentionInDays: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 1),
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['datasetId', 'description', 'groundTruth', 'metadata', 'name', 'retentionInDays'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'PatchDocumentId' })

export type PatchDocumentId = Schema.Schema.Type<typeof PatchDocumentIdSchema>

export const PatchModelIdSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    fieldConfig: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Union([
          Schema.Struct({
            description: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 4096, {
                    expected: 'a string of at most 4096 characters',
                  }),
                ),
              ),
            ),
            enum: Schema.optionalKey(
              Schema.Array(
                Schema.String.check(
                  Schema.isPattern(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 512, {
                    expected: 'a string of at most 512 characters',
                  }),
                ),
              ).check(Schema.isMinLength(1), Schema.isMaxLength(500), Schema.isUnique()),
            ),
            maxLength: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(512),
              ),
            ),
            type: Schema.Literals(['amount', 'date', 'digits', 'enum', 'numeric', 'string']),
          }),
          Schema.Struct({
            fields: Schema.Record(
              Schema.String,
              Schema.Struct({
                description: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 4096, {
                        expected: 'a string of at most 4096 characters',
                      }),
                    ),
                  ),
                ),
                enum: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.check(
                      Schema.isPattern(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/),
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 512, {
                        expected: 'a string of at most 512 characters',
                      }),
                    ),
                  ).check(Schema.isMinLength(1), Schema.isMaxLength(500), Schema.isUnique()),
                ),
                maxLength: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1),
                    Schema.isLessThanOrEqualTo(512),
                  ),
                ),
                type: Schema.Literals(['amount', 'date', 'digits', 'enum', 'numeric', 'string']),
              }),
            ),
            type: Schema.Literal('lines'),
          }),
        ]),
      ),
    ),
    height: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(97),
        Schema.isLessThanOrEqualTo(1921),
      ),
    ),
    metadata: Schema.optionalKey(Schema.Struct({})),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    postprocessConfig: Schema.optionalKey(
      Schema.Union([
        Schema.StructWithRest(Schema.Struct({ strategy: Schema.Literal('BEST_FIRST') }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['strategy'].includes(key)),
          ),
        ),
        Schema.StructWithRest(
          Schema.Struct({
            parameters: Schema.Struct({
              collapse: Schema.optionalKey(Schema.Boolean),
              n: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(3),
              ),
            }),
            strategy: Schema.Literal('BEST_N_PAGES'),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['parameters', 'strategy'].includes(key)),
          ),
        ),
      ]),
    ),
    preprocessConfig: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          autoRotate: Schema.Boolean,
          imageQuality: Schema.Literals(['LOW', 'HIGH']),
          maxPages: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(3),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['autoRotate', 'imageQuality', 'maxPages'].includes(key),
          ),
        ),
      ),
    ),
    trainingId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isPattern(/^las:model-training:[a-f0-9]{32}$/))),
    ),
    width: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(97),
        Schema.isLessThanOrEqualTo(1921),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 1),
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'description',
          'fieldConfig',
          'height',
          'metadata',
          'name',
          'postprocessConfig',
          'preprocessConfig',
          'trainingId',
          'width',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PatchModelId' })

export type PatchModelId = Schema.Schema.Type<typeof PatchModelIdSchema>

export const PatchOrganizationIdSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    paymentMethodId: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^las:payment-method:[a-f0-9]{32}$/)),
    ),
    planId: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(|las:organization:[a-z0-9-_]+\/)las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 1),
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['description', 'name', 'paymentMethodId', 'planId'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PatchOrganizationId' })

export type PatchOrganizationId = Schema.Schema.Type<typeof PatchOrganizationIdSchema>

export const PatchPaymentMethodIdSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    stripeSetupIntentSecret: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 1),
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['description', 'name', 'stripeSetupIntentSecret'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PatchPaymentMethodId' })

export type PatchPaymentMethodId = Schema.Schema.Type<typeof PatchPaymentMethodIdSchema>

export const PatchSecretIdSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(Schema.Struct({})),
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 1),
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['data', 'description', 'name'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PatchSecretId' })

export type PatchSecretId = Schema.Schema.Type<typeof PatchSecretIdSchema>

export const PatchTrainingIdSchema = Schema.StructWithRest(
  Schema.Struct({
    deploymentEnvironmentId: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(|las:organization:[a-z0-9-_]+\/)las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/,
          ),
        ),
      ),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    metadata: Schema.optionalKey(Schema.Struct({})),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    status: Schema.optionalKey(Schema.Literal('cancelled')),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 1),
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['deploymentEnvironmentId', 'description', 'metadata', 'name', 'status'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PatchTrainingId' })

export type PatchTrainingId = Schema.Schema.Type<typeof PatchTrainingIdSchema>

export const PatchTransistionExecutionIdSchema = Schema.Union([
  Schema.Struct({ status: Schema.optionalKey(Schema.Literal('succeeded')) }),
  Schema.Struct({ status: Schema.optionalKey(Schema.Literals(['failed', 'rejected', 'retry'])) }),
]).annotate({ identifier: 'PatchTransistionExecutionId' })

export type PatchTransistionExecutionId = Schema.Schema.Type<
  typeof PatchTransistionExecutionIdSchema
>

export const PatchTransitionIdSchema = Schema.StructWithRest(
  Schema.Struct({
    assets: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          jsRemoteComponent: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^las:asset:[a-f0-9]{32}$/)),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['jsRemoteComponent'].includes(key) ||
              Schema.is(
                Schema.toEncoded(Schema.String.check(Schema.isPattern(/^las:asset:[a-f0-9]{32}$/))),
              )(value),
          ),
        ),
      ),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    environment: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
    environmentSecrets: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isPattern(/^las:secret:[a-f0-9]{32}$/))),
    ),
    inputJsonSchema: Schema.optionalKey(Schema.Struct({})),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    outputJsonSchema: Schema.optionalKey(Schema.Struct({})),
    parameters: Schema.optionalKey(
      Schema.Union([
        Schema.StructWithRest(
          Schema.Struct({
            cpu: Schema.optionalKey(Schema.Literals([256, 512, 1024])),
            environment: Schema.optionalKey(
              Schema.NullOr(Schema.Record(Schema.String, Schema.String)),
            ),
            environmentSecrets: Schema.optionalKey(
              Schema.NullOr(
                Schema.Array(Schema.String.check(Schema.isPattern(/^las:secret:[a-f0-9]{32}$/))),
              ),
            ),
            imageUrl: Schema.optionalKey(Schema.String),
            memory: Schema.optionalKey(Schema.Literals([512, 1024, 2048, 4096, 8192])),
            secretId: Schema.optionalKey(
              Schema.NullOr(Schema.String.check(Schema.isPattern(/^las:secret:[a-f0-9]{32}$/))),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'cpu',
                'environment',
                'environmentSecrets',
                'imageUrl',
                'memory',
                'secretId',
              ].includes(key),
            ),
          ),
        ),
        Schema.StructWithRest(
          Schema.Struct({
            assets: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  jsRemoteComponent: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^las:asset:[a-f0-9]{32}$/)),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.entries(input).every(
                    ([key, value]) =>
                      ['jsRemoteComponent'].includes(key) ||
                      Schema.is(
                        Schema.toEncoded(
                          Schema.String.check(Schema.isPattern(/^las:asset:[a-f0-9]{32}$/)),
                        ),
                      )(value),
                  ),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['assets'].includes(key))),
        ),
      ]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 1),
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'assets',
          'description',
          'environment',
          'environmentSecrets',
          'inputJsonSchema',
          'name',
          'outputJsonSchema',
          'parameters',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PatchTransitionId' })

export type PatchTransitionId = Schema.Schema.Type<typeof PatchTransitionIdSchema>

export const PatchUserIdSchema = Schema.StructWithRest(
  Schema.Struct({
    avatar: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 131072, {
            expected: 'a string of at most 131072 characters',
          }),
        ),
      ),
    ),
    metadata: Schema.optionalKey(Schema.Struct({})),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 1),
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['avatar', 'metadata', 'name'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PatchUserId' })

export type PatchUserId = Schema.Schema.Type<typeof PatchUserIdSchema>

export const PatchWorkflowExecutionIdSchema = Schema.StructWithRest(
  Schema.Struct({
    nextTransitionId: Schema.Union([
      Schema.String.check(Schema.isPattern(/^las:transition:[a-f0-9]{32}$/)),
      Schema.String.check(Schema.isPattern(/^las:transition:commons-[0-9A-Za-z-]+$/)),
    ]),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['nextTransitionId'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PatchWorkflowExecutionId' })

export type PatchWorkflowExecutionId = Schema.Schema.Type<typeof PatchWorkflowExecutionIdSchema>

export const PatchWorkflowIdSchema = Schema.StructWithRest(
  Schema.Struct({
    completedConfig: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          environment: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          environmentSecrets: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^las:secret:[a-f0-9]{32}$/))),
          ),
          imageUrl: Schema.String,
          secretId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^las:secret:[a-f0-9]{32}$/)),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['environment', 'environmentSecrets', 'imageUrl', 'secretId'].includes(key),
          ),
        ),
      ),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    errorConfig: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
            ),
          ),
          manualRetry: Schema.optionalKey(Schema.Boolean),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['email', 'manualRetry'].includes(key)),
        ),
      ),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 1),
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['completedConfig', 'description', 'errorConfig', 'name'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PatchWorkflowId' })

export type PatchWorkflowId = Schema.Schema.Type<typeof PatchWorkflowIdSchema>

export const PaymentMethodSchema = Schema.StructWithRest(
  Schema.Struct({
    createdBy: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    createdTime: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ),
    ),
    description: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    details: Schema.NullOr(Schema.Struct({})),
    name: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    paymentMethodId: Schema.String.check(Schema.isPattern(/^las:payment-method:[a-f0-9]{32}$/)),
    stripePublishableKey: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    stripeSetupIntentSecret: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    updatedBy: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    updatedTime: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'createdBy',
          'createdTime',
          'description',
          'details',
          'name',
          'paymentMethodId',
          'stripePublishableKey',
          'stripeSetupIntentSecret',
          'updatedBy',
          'updatedTime',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PaymentMethod' })

export type PaymentMethod = Schema.Schema.Type<typeof PaymentMethodSchema>

export const PaymentMethodsSchema = Schema.StructWithRest(
  Schema.Struct({
    nextToken: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    paymentMethods: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          createdBy: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          createdTime: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
              ),
            ),
          ),
          description: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          details: Schema.NullOr(Schema.Struct({})),
          name: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          paymentMethodId: Schema.String.check(
            Schema.isPattern(/^las:payment-method:[a-f0-9]{32}$/),
          ),
          stripePublishableKey: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
          stripeSetupIntentSecret: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
          updatedBy: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          updatedTime: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
              ),
            ),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'createdBy',
              'createdTime',
              'description',
              'details',
              'name',
              'paymentMethodId',
              'stripePublishableKey',
              'stripeSetupIntentSecret',
              'updatedBy',
              'updatedTime',
            ].includes(key),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['nextToken', 'paymentMethods'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PaymentMethods' })

export type PaymentMethods = Schema.Schema.Type<typeof PaymentMethodsSchema>

export const PlanSchema = Schema.StructWithRest(
  Schema.Struct({
    activeModels: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
    available: Schema.Boolean,
    currency: Schema.Literals(['USD', 'EUR', 'NOK']),
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    fieldPredictions: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
    gpuHours: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
    latest: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
    license: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
    modelDeploymentUnits: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
    name: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    organizationId: Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^las:organization:[a-z0-9-_]+$/)),
    ),
    planId: Schema.String.check(Schema.isPattern(/^las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'activeModels',
          'available',
          'currency',
          'description',
          'fieldPredictions',
          'gpuHours',
          'latest',
          'license',
          'modelDeploymentUnits',
          'name',
          'organizationId',
          'planId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Plan' })

export type Plan = Schema.Schema.Type<typeof PlanSchema>

export const PlansSchema = Schema.StructWithRest(
  Schema.Struct({
    nextToken: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    plans: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          activeModels: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
          available: Schema.Boolean,
          currency: Schema.Literals(['USD', 'EUR', 'NOK']),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
          fieldPredictions: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
          gpuHours: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
          latest: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          license: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
          modelDeploymentUnits: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
          name: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          organizationId: Schema.NullOr(
            Schema.String.check(Schema.isPattern(/^las:organization:[a-z0-9-_]+$/)),
          ),
          planId: Schema.String.check(
            Schema.isPattern(/^las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'activeModels',
              'available',
              'currency',
              'description',
              'fieldPredictions',
              'gpuHours',
              'latest',
              'license',
              'modelDeploymentUnits',
              'name',
              'organizationId',
              'planId',
            ].includes(key),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['nextToken', 'plans'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Plans' })

export type Plans = Schema.Schema.Type<typeof PlansSchema>

export const PostAppClientsSchema = Schema.StructWithRest(
  Schema.Struct({
    callbackUrls: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isPattern(/^http:\/\/localhost.*|^https:\/\/.*/))),
    ),
    defaultLoginUrl: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^http:\/\/localhost.*|^https:\/\/.*/)),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    generateSecret: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
    loginUrls: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isPattern(/^http:\/\/localhost.*|^https:\/\/.*/))),
    ),
    logoutUrls: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isPattern(/^http:\/\/localhost.*|^https:\/\/.*/))),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'callbackUrls',
          'defaultLoginUrl',
          'description',
          'generateSecret',
          'loginUrls',
          'logoutUrls',
          'name',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PostAppClients' })

export type PostAppClients = Schema.Schema.Type<typeof PostAppClientsSchema>

export const PostAssetsSchema = Schema.StructWithRest(
  Schema.Struct({
    content: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 6250000, {
        expected: 'a string of at most 6250000 characters',
      }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['content', 'description', 'name'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PostAssets' })

export type PostAssets = Schema.Schema.Type<typeof PostAssetsSchema>

export const PostDataBundlesSchema = Schema.StructWithRest(
  Schema.Struct({
    datasetIds: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isPattern(/^las:dataset:[a-f0-9]{32}$/))).check(
        Schema.isMinLength(1),
      ),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['datasetIds', 'description', 'name'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PostDataBundles' })

export type PostDataBundles = Schema.Schema.Type<typeof PostDataBundlesSchema>

export const PostDatasetsSchema = Schema.StructWithRest(
  Schema.Struct({
    containsPersonallyIdentifiableInformation: Schema.optionalKey(Schema.Boolean),
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    metadata: Schema.optionalKey(Schema.Struct({})),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    retentionInDays: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'containsPersonallyIdentifiableInformation',
          'description',
          'metadata',
          'name',
          'retentionInDays',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PostDatasets' })

export type PostDatasets = Schema.Schema.Type<typeof PostDatasetsSchema>

export const PostDocumentsSchema = Schema.StructWithRest(
  Schema.Struct({
    consentId: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^las:consent:[a-f0-9]{32}$/)),
    ),
    content: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 6250000, {
        expected: 'a string of at most 6250000 characters',
      }),
    ),
    contentType: Schema.NullOr(
      Schema.Literals(['application/pdf', 'image/jpeg', 'image/png', 'image/tiff']),
    ),
    datasetId: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^las:dataset:[a-f0-9]{32}$/)),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    groundTruth: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            label: Schema.String.check(
              Schema.isPattern(/^[0-9A-Za-z-_]+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ),
            value: Schema.Union([
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 0, {
                    expected: 'a string of at least 0 characters',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 512, {
                    expected: 'a string of at most 512 characters',
                  }),
                ),
              ),
              Schema.NullOr(Schema.Boolean),
              Schema.NullOr(Schema.Number),
              Schema.NullOr(GroundTruthListSchema),
            ]),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['label', 'value'].includes(key)),
          ),
        ),
      ),
    ),
    metadata: Schema.optionalKey(Schema.Struct({})),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    retentionInDays: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'consentId',
          'content',
          'contentType',
          'datasetId',
          'description',
          'groundTruth',
          'metadata',
          'name',
          'retentionInDays',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PostDocuments' })

export type PostDocuments = Schema.Schema.Type<typeof PostDocumentsSchema>

export const PostHeartbeatsSchema = Schema.Struct({}).annotate({ identifier: 'PostHeartbeats' })

export type PostHeartbeats = Schema.Schema.Type<typeof PostHeartbeatsSchema>

export const PostModelsSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    fieldConfig: Schema.Record(
      Schema.String,
      Schema.Union([
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
          enum: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 512, {
                  expected: 'a string of at most 512 characters',
                }),
              ),
            ).check(Schema.isMinLength(1), Schema.isMaxLength(500), Schema.isUnique()),
          ),
          maxLength: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(512),
            ),
          ),
          type: Schema.Literals(['amount', 'date', 'digits', 'enum', 'numeric', 'string']),
        }),
        Schema.Struct({
          fields: Schema.Record(
            Schema.String,
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 4096, {
                      expected: 'a string of at most 4096 characters',
                    }),
                  ),
                ),
              ),
              enum: Schema.optionalKey(
                Schema.Array(
                  Schema.String.check(
                    Schema.isPattern(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/),
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 512, {
                      expected: 'a string of at most 512 characters',
                    }),
                  ),
                ).check(Schema.isMinLength(1), Schema.isMaxLength(500), Schema.isUnique()),
              ),
              maxLength: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(512),
                ),
              ),
              type: Schema.Literals(['amount', 'date', 'digits', 'enum', 'numeric', 'string']),
            }),
          ),
          type: Schema.Literal('lines'),
        }),
      ]),
    ),
    height: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(97),
        Schema.isLessThanOrEqualTo(1921),
      ),
    ),
    metadata: Schema.optionalKey(Schema.Struct({})),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    postprocessConfig: Schema.optionalKey(
      Schema.Union([
        Schema.StructWithRest(Schema.Struct({ strategy: Schema.Literal('BEST_FIRST') }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['strategy'].includes(key)),
          ),
        ),
        Schema.StructWithRest(
          Schema.Struct({
            parameters: Schema.Struct({
              collapse: Schema.optionalKey(Schema.Boolean),
              n: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(3),
              ),
            }),
            strategy: Schema.Literal('BEST_N_PAGES'),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['parameters', 'strategy'].includes(key)),
          ),
        ),
      ]),
    ),
    preprocessConfig: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          autoRotate: Schema.Boolean,
          imageQuality: Schema.Literals(['LOW', 'HIGH']),
          maxPages: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(3),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['autoRotate', 'imageQuality', 'maxPages'].includes(key),
          ),
        ),
      ),
    ),
    width: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(97),
        Schema.isLessThanOrEqualTo(1921),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'description',
          'fieldConfig',
          'height',
          'metadata',
          'name',
          'postprocessConfig',
          'preprocessConfig',
          'width',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PostModels' })

export type PostModels = Schema.Schema.Type<typeof PostModelsSchema>

export const PostOrganizationsSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))
  .annotate({ identifier: 'PostOrganizations' })

export type PostOrganizations = Schema.Schema.Type<typeof PostOrganizationsSchema>

export const PostPaymentMethodsSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'name'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PostPaymentMethods' })

export type PostPaymentMethods = Schema.Schema.Type<typeof PostPaymentMethodsSchema>

export const PostPredictionsSchema = Schema.StructWithRest(
  Schema.Struct({
    autoRotate: Schema.optionalKey(Schema.Boolean),
    documentId: Schema.String.check(Schema.isPattern(/^las:document:[a-f0-9]{32}$/)),
    imageQuality: Schema.optionalKey(Schema.Literals(['LOW', 'HIGH'])),
    maxPages: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(3),
      ),
    ),
    modelId: Schema.String.check(
      Schema.isPattern(/^(|las:organization:[a-z0-9-_]+\/)las:model:[a-z0-9-_]+$/),
    ),
    postprocessConfig: Schema.optionalKey(
      Schema.Union([
        Schema.StructWithRest(Schema.Struct({ strategy: Schema.Literal('BEST_FIRST') }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['strategy'].includes(key)),
          ),
        ),
        Schema.StructWithRest(
          Schema.Struct({
            parameters: Schema.Struct({
              collapse: Schema.optionalKey(Schema.Boolean),
              n: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(3),
              ),
            }),
            strategy: Schema.Literal('BEST_N_PAGES'),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['parameters', 'strategy'].includes(key)),
          ),
        ),
      ]),
    ),
    rotation: Schema.optionalKey(Schema.Literals([0, 90, 180, 270])),
    trainingId: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^las:model-training:[a-f0-9]{32}$/)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'autoRotate',
          'documentId',
          'imageQuality',
          'maxPages',
          'modelId',
          'postprocessConfig',
          'rotation',
          'trainingId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PostPredictions' })

export type PostPredictions = Schema.Schema.Type<typeof PostPredictionsSchema>

export const PostSecretsSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.Struct({}),
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['data', 'description', 'name'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PostSecrets' })

export type PostSecrets = Schema.Schema.Type<typeof PostSecretsSchema>

export const PostSignUpSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.String.check(
      Schema.isPattern(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    password: Schema.String.check(
      Schema.isPattern(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[\^$*.\[\]{}\(\)?\-"!@#%&\/,><':;|_~`])\S{8,99}$/,
      ),
    ),
    reCaptchaResponse: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['email', 'name', 'password', 'reCaptchaResponse'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PostSignUp' })

export type PostSignUp = Schema.Schema.Type<typeof PostSignUpSchema>

export const PostTrainingsSchema = Schema.StructWithRest(
  Schema.Struct({
    dataBundleIds: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(Schema.isPattern(/^las:model-data-bundle:[a-f0-9]{32}$/)),
      ).check(Schema.isMinLength(1)),
    ),
    dataScientistAssistance: Schema.optionalKey(Schema.Boolean),
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    instanceType: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['small-gpu', 'medium-gpu', 'large-gpu'])),
    ),
    metadata: Schema.optionalKey(Schema.Struct({})),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    warmStartConfig: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          trainingId: Schema.String.check(Schema.isPattern(/^las:model-training:[a-f0-9]{32}$/)),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['trainingId'].includes(key)),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'dataBundleIds',
          'dataScientistAssistance',
          'description',
          'instanceType',
          'metadata',
          'name',
          'warmStartConfig',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PostTrainings' })

export type PostTrainings = Schema.Schema.Type<typeof PostTrainingsSchema>

export const PostTransitionExecutionSchema = Schema.Struct({}).annotate({
  identifier: 'PostTransitionExecution',
})

export type PostTransitionExecution = Schema.Schema.Type<typeof PostTransitionExecutionSchema>

export const PostTransitionsSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    inputJsonSchema: Schema.optionalKey(Schema.Struct({})),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    outputJsonSchema: Schema.optionalKey(Schema.Struct({})),
    parameters: Schema.optionalKey(
      Schema.Union([
        Schema.StructWithRest(
          Schema.Struct({
            cpu: Schema.optionalKey(Schema.Literals([256, 512, 1024])),
            environment: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
            environmentSecrets: Schema.optionalKey(
              Schema.Array(Schema.String.check(Schema.isPattern(/^las:secret:[a-f0-9]{32}$/))),
            ),
            imageUrl: Schema.String,
            memory: Schema.optionalKey(Schema.Literals([512, 1024, 2048, 4096, 8192])),
            secretId: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^las:secret:[a-f0-9]{32}$/)),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'cpu',
                'environment',
                'environmentSecrets',
                'imageUrl',
                'memory',
                'secretId',
              ].includes(key),
            ),
          ),
        ),
        Schema.StructWithRest(
          Schema.Struct({
            assets: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  jsRemoteComponent: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^las:asset:[a-f0-9]{32}$/)),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.entries(input).every(
                    ([key, value]) =>
                      ['jsRemoteComponent'].includes(key) ||
                      Schema.is(
                        Schema.toEncoded(
                          Schema.String.check(Schema.isPattern(/^las:asset:[a-f0-9]{32}$/)),
                        ),
                      )(value),
                  ),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['assets'].includes(key))),
        ),
      ]),
    ),
    timeoutInSeconds: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(60),
        Schema.isLessThanOrEqualTo(1800),
      ),
    ),
    transitionType: Schema.Literals(['docker', 'manual']),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'description',
          'inputJsonSchema',
          'name',
          'outputJsonSchema',
          'parameters',
          'timeoutInSeconds',
          'transitionType',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PostTransitions' })

export type PostTransitions = Schema.Schema.Type<typeof PostTransitionsSchema>

export const PostUsersSchema = Schema.StructWithRest(
  Schema.Struct({
    appClientId: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^las:app-client:[a-z0-9-_]+$/)),
    ),
    avatar: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 131072, {
            expected: 'a string of at most 131072 characters',
          }),
        ),
      ),
    ),
    email: Schema.String.check(
      Schema.isPattern(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
    ),
    metadata: Schema.optionalKey(Schema.Struct({})),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['appClientId', 'avatar', 'email', 'metadata', 'name'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PostUsers' })

export type PostUsers = Schema.Schema.Type<typeof PostUsersSchema>

export const PostWorkflowExecutionsSchema = Schema.StructWithRest(
  Schema.Struct({ input: Schema.Struct({}) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['input'].includes(key))))
  .annotate({ identifier: 'PostWorkflowExecutions' })

export type PostWorkflowExecutions = Schema.Schema.Type<typeof PostWorkflowExecutionsSchema>

export const PostWorkflowsSchema = Schema.StructWithRest(
  Schema.Struct({
    completedConfig: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          environment: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          environmentSecrets: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^las:secret:[a-f0-9]{32}$/))),
          ),
          imageUrl: Schema.String,
          secretId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^las:secret:[a-f0-9]{32}$/)),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['environment', 'environmentSecrets', 'imageUrl', 'secretId'].includes(key),
          ),
        ),
      ),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    errorConfig: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
            ),
          ),
          manualRetry: Schema.optionalKey(Schema.Boolean),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['email', 'manualRetry'].includes(key)),
        ),
      ),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    specification: Schema.StructWithRest(
      Schema.Struct({
        definition: Schema.Struct({}),
        language: Schema.optionalKey(Schema.Literal('ASL')),
        version: Schema.optionalKey(Schema.Literal('1.0.0')),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['definition', 'language', 'version'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['completedConfig', 'description', 'errorConfig', 'name', 'specification'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PostWorkflows' })

export type PostWorkflows = Schema.Schema.Type<typeof PostWorkflowsSchema>

export const PredictionSchema = Schema.StructWithRest(
  Schema.Struct({
    createdBy: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    createdTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ),
      ),
    ),
    documentId: Schema.String.check(Schema.isPattern(/^las:document:[a-f0-9]{32}$/)),
    inferenceTime: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
    modelId: Schema.String.check(
      Schema.isPattern(/^(|las:organization:[a-z0-9-_]+\/)las:model:[a-z0-9-_]+$/),
    ),
    predictionId: Schema.String.check(Schema.isPattern(/^las:prediction:[a-f0-9]{32}$/)),
    predictions: Schema.Array(
      Schema.Union([
        Schema.StructWithRest(
          Schema.Struct({
            confidence: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            ),
            label: Schema.String.check(
              Schema.isPattern(/^[0-9A-Za-z-_]+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ),
            location: Schema.optionalKey(
              Schema.Array(
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
              ).check(Schema.isBetweenLength(4, 4)),
            ),
            page: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            value: Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 512, {
                  expected: 'a string of at most 512 characters',
                }),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['confidence', 'label', 'location', 'page', 'value'].includes(key),
            ),
          ),
        ),
        Schema.StructWithRest(
          Schema.Struct({
            label: Schema.String.check(
              Schema.isPattern(/^[0-9A-Za-z-_]+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ),
            page: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            value: Schema.Array(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    confidence: Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(1),
                    ),
                    label: Schema.String.check(
                      Schema.isPattern(/^[0-9A-Za-z-_]+$/),
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 36, {
                        expected: 'a string of at most 36 characters',
                      }),
                    ),
                    location: Schema.optionalKey(
                      Schema.Array(
                        Schema.Number.check(
                          Schema.isGreaterThanOrEqualTo(0),
                          Schema.isLessThanOrEqualTo(1),
                        ),
                      ).check(Schema.isBetweenLength(4, 4)),
                    ),
                    page: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    value: Schema.NullOr(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 512, {
                          expected: 'a string of at most 512 characters',
                        }),
                      ),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['confidence', 'label', 'location', 'page', 'value'].includes(key),
                    ),
                  ),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['label', 'page', 'value'].includes(key)),
          ),
        ),
      ]),
    ),
    trainingId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isPattern(/^las:model-training:[a-f0-9]{32}$/))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'createdBy',
          'createdTime',
          'documentId',
          'inferenceTime',
          'modelId',
          'predictionId',
          'predictions',
          'trainingId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Prediction' })

export type Prediction = Schema.Schema.Type<typeof PredictionSchema>

export const PredictionsSchema = Schema.StructWithRest(
  Schema.Struct({
    nextToken: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    order: Schema.optionalKey(Schema.Literals(['ascending', 'descending'])),
    predictions: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          createdBy: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
          createdTime: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
                ),
              ),
            ),
          ),
          documentId: Schema.String.check(Schema.isPattern(/^las:document:[a-f0-9]{32}$/)),
          inferenceTime: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
          modelId: Schema.String.check(
            Schema.isPattern(/^(|las:organization:[a-z0-9-_]+\/)las:model:[a-z0-9-_]+$/),
          ),
          predictionId: Schema.String.check(Schema.isPattern(/^las:prediction:[a-f0-9]{32}$/)),
          predictions: Schema.Array(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  confidence: Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(1),
                  ),
                  label: Schema.String.check(
                    Schema.isPattern(/^[0-9A-Za-z-_]+$/),
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 36, {
                      expected: 'a string of at most 36 characters',
                    }),
                  ),
                  location: Schema.optionalKey(
                    Schema.Array(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ),
                    ).check(Schema.isBetweenLength(4, 4)),
                  ),
                  page: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  ),
                  value: Schema.NullOr(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 512, {
                        expected: 'a string of at most 512 characters',
                      }),
                    ),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['confidence', 'label', 'location', 'page', 'value'].includes(key),
                  ),
                ),
              ),
              Schema.StructWithRest(
                Schema.Struct({
                  label: Schema.String.check(
                    Schema.isPattern(/^[0-9A-Za-z-_]+$/),
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 36, {
                      expected: 'a string of at most 36 characters',
                    }),
                  ),
                  page: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  ),
                  value: Schema.Array(
                    Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          confidence: Schema.Number.check(
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(1),
                          ),
                          label: Schema.String.check(
                            Schema.isPattern(/^[0-9A-Za-z-_]+$/),
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 36, {
                              expected: 'a string of at most 36 characters',
                            }),
                          ),
                          location: Schema.optionalKey(
                            Schema.Array(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(1),
                              ),
                            ).check(Schema.isBetweenLength(4, 4)),
                          ),
                          page: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                          ),
                          value: Schema.NullOr(
                            Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 1, {
                                expected: 'a string of at least 1 character',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 512, {
                                expected: 'a string of at most 512 characters',
                              }),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['confidence', 'label', 'location', 'page', 'value'].includes(key),
                          ),
                        ),
                      ),
                    ),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['label', 'page', 'value'].includes(key)),
                ),
              ),
            ]),
          ),
          trainingId: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^las:model-training:[a-f0-9]{32}$/)),
            ),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'createdBy',
              'createdTime',
              'documentId',
              'inferenceTime',
              'modelId',
              'predictionId',
              'predictions',
              'trainingId',
            ].includes(key),
          ),
        ),
      ),
    ),
    sortBy: Schema.optionalKey(Schema.Literal('createdTime')),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['nextToken', 'order', 'predictions', 'sortBy'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Predictions' })

export type Predictions = Schema.Schema.Type<typeof PredictionsSchema>

export const ProfileSchema = Schema.StructWithRest(
  Schema.Struct({
    createdTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ),
      ),
    ),
    email: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
      ),
    ),
    familyName: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    givenName: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    locale: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    metadata: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    picture: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    profileId: Schema.String.check(Schema.isPattern(/^las:profile:[a-f0-9]{32}$/)),
    updatedTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'createdTime',
          'email',
          'familyName',
          'givenName',
          'locale',
          'metadata',
          'name',
          'picture',
          'profileId',
          'updatedTime',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Profile' })

export type Profile = Schema.Schema.Type<typeof ProfileSchema>

export const SecretSchema = Schema.StructWithRest(
  Schema.Struct({
    createdBy: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    createdTime: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ),
    ),
    description: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    name: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    secretId: Schema.String.check(Schema.isPattern(/^las:secret:[a-f0-9]{32}$/)),
    updatedBy: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    updatedTime: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'createdBy',
          'createdTime',
          'description',
          'name',
          'secretId',
          'updatedBy',
          'updatedTime',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Secret' })

export type Secret = Schema.Schema.Type<typeof SecretSchema>

export const SecretsSchema = Schema.StructWithRest(
  Schema.Struct({
    nextToken: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    secrets: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          createdBy: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          createdTime: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
              ),
            ),
          ),
          description: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          name: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          secretId: Schema.String.check(Schema.isPattern(/^las:secret:[a-f0-9]{32}$/)),
          updatedBy: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          updatedTime: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
              ),
            ),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'createdBy',
              'createdTime',
              'description',
              'name',
              'secretId',
              'updatedBy',
              'updatedTime',
            ].includes(key),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['nextToken', 'secrets'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Secrets' })

export type Secrets = Schema.Schema.Type<typeof SecretsSchema>

export const SignUpSchema = Schema.StructWithRest(
  Schema.Struct({
    clientId: Schema.String,
    username: Schema.String.check(
      Schema.isPattern(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['clientId', 'username'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SignUp' })

export type SignUp = Schema.Schema.Type<typeof SignUpSchema>

export const TrainingSchema = Schema.StructWithRest(
  Schema.Struct({
    createdBy: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    createdTime: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ),
    ),
    dataBundleIds: Schema.Array(
      Schema.String.check(Schema.isPattern(/^las:model-data-bundle:[a-f0-9]{32}$/)),
    ),
    dataScientistAssistance: Schema.optionalKey(Schema.Boolean),
    deploymentEnvironmentId: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(|las:organization:[a-z0-9-_]+\/)las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/,
          ),
        ),
      ),
    ),
    description: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    evaluation: Schema.Struct({}),
    gpuHours: Schema.NullOr(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
    instanceType: Schema.Literals(['small-gpu', 'medium-gpu', 'large-gpu']),
    metadata: Schema.NullOr(Schema.Struct({})),
    modelId: Schema.String.check(Schema.isPattern(/^las:model:[a-z0-9-_]+$/)),
    name: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    status: Schema.Literals([
      'waiting-for-approval',
      'pending',
      'running',
      'succeeded',
      'failed',
      'cancelled',
    ]),
    trainingId: Schema.String.check(Schema.isPattern(/^las:model-training:[a-f0-9]{32}$/)),
    updatedBy: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    updatedTime: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ),
    ),
    warmStartConfig: Schema.optionalKey(
      Schema.Union([
        Schema.StructWithRest(
          Schema.Struct({
            trainingId: Schema.String.check(Schema.isPattern(/^las:model-training:[a-f0-9]{32}$/)),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['trainingId'].includes(key)),
          ),
        ),
        Schema.StructWithRest(Schema.Struct({}), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
      ]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'createdBy',
          'createdTime',
          'dataBundleIds',
          'dataScientistAssistance',
          'deploymentEnvironmentId',
          'description',
          'evaluation',
          'gpuHours',
          'instanceType',
          'metadata',
          'modelId',
          'name',
          'status',
          'trainingId',
          'updatedBy',
          'updatedTime',
          'warmStartConfig',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Training' })

export type Training = Schema.Schema.Type<typeof TrainingSchema>

export const TrainingsSchema = Schema.StructWithRest(
  Schema.Struct({
    nextToken: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    status: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
          'waiting-for-approval',
          'pending',
          'running',
          'succeeded',
          'failed',
          'cancelled',
        ]),
      ),
    ),
    trainings: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          createdBy: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          createdTime: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
              ),
            ),
          ),
          dataBundleIds: Schema.Array(
            Schema.String.check(Schema.isPattern(/^las:model-data-bundle:[a-f0-9]{32}$/)),
          ),
          dataScientistAssistance: Schema.optionalKey(Schema.Boolean),
          deploymentEnvironmentId: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(|las:organization:[a-z0-9-_]+\/)las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/,
                ),
              ),
            ),
          ),
          description: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          evaluation: Schema.Struct({}),
          gpuHours: Schema.NullOr(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
          instanceType: Schema.Literals(['small-gpu', 'medium-gpu', 'large-gpu']),
          metadata: Schema.NullOr(Schema.Struct({})),
          modelId: Schema.String.check(Schema.isPattern(/^las:model:[a-z0-9-_]+$/)),
          name: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          status: Schema.Literals([
            'waiting-for-approval',
            'pending',
            'running',
            'succeeded',
            'failed',
            'cancelled',
          ]),
          trainingId: Schema.String.check(Schema.isPattern(/^las:model-training:[a-f0-9]{32}$/)),
          updatedBy: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          updatedTime: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
              ),
            ),
          ),
          warmStartConfig: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  trainingId: Schema.String.check(
                    Schema.isPattern(/^las:model-training:[a-f0-9]{32}$/),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['trainingId'].includes(key)),
                ),
              ),
              Schema.StructWithRest(Schema.Struct({}), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
            ]),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'createdBy',
              'createdTime',
              'dataBundleIds',
              'dataScientistAssistance',
              'deploymentEnvironmentId',
              'description',
              'evaluation',
              'gpuHours',
              'instanceType',
              'metadata',
              'modelId',
              'name',
              'status',
              'trainingId',
              'updatedBy',
              'updatedTime',
              'warmStartConfig',
            ].includes(key),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['nextToken', 'status', 'trainings'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Trainings' })

export type Trainings = Schema.Schema.Type<typeof TrainingsSchema>

export const TransitionSchema = Schema.StructWithRest(
  Schema.Struct({
    assets: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          jsRemoteComponent: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^las:asset:[a-f0-9]{32}$/)),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['jsRemoteComponent'].includes(key) ||
              Schema.is(
                Schema.toEncoded(Schema.String.check(Schema.isPattern(/^las:asset:[a-f0-9]{32}$/))),
              )(value),
          ),
        ),
      ),
    ),
    createdBy: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    createdTime: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ),
    ),
    description: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    inputJsonSchema: Schema.optionalKey(Schema.Struct({})),
    name: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    outputJsonSchema: Schema.optionalKey(Schema.Struct({})),
    parameters: Schema.Struct({}),
    timeoutInSeconds: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(60),
      Schema.isLessThanOrEqualTo(1800),
    ),
    transitionId: Schema.Union([
      Schema.String.check(Schema.isPattern(/^las:transition:[a-f0-9]{32}$/)),
      Schema.String.check(Schema.isPattern(/^las:transition:commons-[0-9A-Za-z-]+$/)),
    ]),
    transitionType: Schema.Literals(['docker', 'manual']),
    updatedBy: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    updatedTime: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'assets',
          'createdBy',
          'createdTime',
          'description',
          'inputJsonSchema',
          'name',
          'outputJsonSchema',
          'parameters',
          'timeoutInSeconds',
          'transitionId',
          'transitionType',
          'updatedBy',
          'updatedTime',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Transition' })

export type Transition = Schema.Schema.Type<typeof TransitionSchema>

export const TransitionExecutionSchema = Schema.StructWithRest(
  Schema.Struct({
    completedBy: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    endTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ),
      ),
    ),
    executionId: Schema.String.check(Schema.isPattern(/^las:transition-execution:[a-f0-9]{32}$/)),
    input: Schema.NullOr(Schema.Struct({})),
    logId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isPattern(/^las:log:[a-f0-9]{32}$/))),
    ),
    startTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ),
      ),
    ),
    status: Schema.Literals(['running', 'succeeded', 'failed', 'rejected', 'retry']),
    transitionId: Schema.Union([
      Schema.String.check(Schema.isPattern(/^las:transition:[a-f0-9]{32}$/)),
      Schema.String.check(Schema.isPattern(/^las:transition:commons-[0-9A-Za-z-]+$/)),
    ]),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'completedBy',
          'endTime',
          'executionId',
          'input',
          'logId',
          'startTime',
          'status',
          'transitionId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'TransitionExecution' })

export type TransitionExecution = Schema.Schema.Type<typeof TransitionExecutionSchema>

export const TransitionExecutionsSchema = Schema.StructWithRest(
  Schema.Struct({
    executions: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          completedBy: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          endTime: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
                ),
              ),
            ),
          ),
          executionId: Schema.String.check(
            Schema.isPattern(/^las:transition-execution:[a-f0-9]{32}$/),
          ),
          input: Schema.NullOr(Schema.Struct({})),
          logId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isPattern(/^las:log:[a-f0-9]{32}$/))),
          ),
          startTime: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
                ),
              ),
            ),
          ),
          status: Schema.Literals(['running', 'succeeded', 'failed', 'rejected', 'retry']),
          transitionId: Schema.Union([
            Schema.String.check(Schema.isPattern(/^las:transition:[a-f0-9]{32}$/)),
            Schema.String.check(Schema.isPattern(/^las:transition:commons-[0-9A-Za-z-]+$/)),
          ]),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'completedBy',
              'endTime',
              'executionId',
              'input',
              'logId',
              'startTime',
              'status',
              'transitionId',
            ].includes(key),
          ),
        ),
      ),
    ),
    nextToken: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    status: Schema.optionalKey(
      Schema.Array(Schema.Literals(['running', 'succeeded', 'failed', 'rejected', 'retry'])),
    ),
    transitionId: Schema.Union([
      Schema.String.check(Schema.isPattern(/^las:transition:[a-f0-9]{32}$/)),
      Schema.String.check(Schema.isPattern(/^las:transition:commons-[0-9A-Za-z-]+$/)),
    ]),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['executions', 'nextToken', 'status', 'transitionId'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'TransitionExecutions' })

export type TransitionExecutions = Schema.Schema.Type<typeof TransitionExecutionsSchema>

export const TransitionsSchema = Schema.StructWithRest(
  Schema.Struct({
    nextToken: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    transitionType: Schema.optionalKey(Schema.Array(Schema.Literals(['docker', 'manual']))),
    transitions: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          assets: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                jsRemoteComponent: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^las:asset:[a-f0-9]{32}$/)),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.entries(input).every(
                  ([key, value]) =>
                    ['jsRemoteComponent'].includes(key) ||
                    Schema.is(
                      Schema.toEncoded(
                        Schema.String.check(Schema.isPattern(/^las:asset:[a-f0-9]{32}$/)),
                      ),
                    )(value),
                ),
              ),
            ),
          ),
          createdBy: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          createdTime: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
              ),
            ),
          ),
          description: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          inputJsonSchema: Schema.optionalKey(Schema.Struct({})),
          name: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          outputJsonSchema: Schema.optionalKey(Schema.Struct({})),
          parameters: Schema.Struct({}),
          timeoutInSeconds: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(60),
            Schema.isLessThanOrEqualTo(1800),
          ),
          transitionId: Schema.Union([
            Schema.String.check(Schema.isPattern(/^las:transition:[a-f0-9]{32}$/)),
            Schema.String.check(Schema.isPattern(/^las:transition:commons-[0-9A-Za-z-]+$/)),
          ]),
          transitionType: Schema.Literals(['docker', 'manual']),
          updatedBy: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          updatedTime: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
              ),
            ),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'assets',
              'createdBy',
              'createdTime',
              'description',
              'inputJsonSchema',
              'name',
              'outputJsonSchema',
              'parameters',
              'timeoutInSeconds',
              'transitionId',
              'transitionType',
              'updatedBy',
              'updatedTime',
            ].includes(key),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['nextToken', 'transitionType', 'transitions'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Transitions' })

export type Transitions = Schema.Schema.Type<typeof TransitionsSchema>

export const UserSchema = Schema.StructWithRest(
  Schema.Struct({
    avatar: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 131072, {
            expected: 'a string of at most 131072 characters',
          }),
        ),
      ),
    ),
    createdBy: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    createdTime: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ),
    ),
    email: Schema.String.check(
      Schema.isPattern(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
    ),
    metadata: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ),
    ),
    profileId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isPattern(/^las:profile:[a-f0-9]{32}$/))),
    ),
    updatedBy: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    updatedTime: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ),
    ),
    userId: Schema.String.check(Schema.isPattern(/^las:user:[a-f0-9]{32}$/)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'avatar',
          'createdBy',
          'createdTime',
          'email',
          'metadata',
          'name',
          'profileId',
          'updatedBy',
          'updatedTime',
          'userId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const UsersSchema = Schema.StructWithRest(
  Schema.Struct({
    nextToken: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    users: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          avatar: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 131072, {
                  expected: 'a string of at most 131072 characters',
                }),
              ),
            ),
          ),
          createdBy: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          createdTime: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
              ),
            ),
          ),
          email: Schema.String.check(
            Schema.isPattern(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
          ),
          metadata: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
          profileId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isPattern(/^las:profile:[a-f0-9]{32}$/))),
          ),
          updatedBy: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          updatedTime: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
              ),
            ),
          ),
          userId: Schema.String.check(Schema.isPattern(/^las:user:[a-f0-9]{32}$/)),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'avatar',
              'createdBy',
              'createdTime',
              'email',
              'metadata',
              'name',
              'profileId',
              'updatedBy',
              'updatedTime',
              'userId',
            ].includes(key),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['nextToken', 'users'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Users' })

export type Users = Schema.Schema.Type<typeof UsersSchema>

export const WorkflowSchema = Schema.StructWithRest(
  Schema.Struct({
    completedConfig: Schema.NullOr(
      Schema.StructWithRest(
        Schema.Struct({
          environment: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          environmentSecrets: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^las:secret:[a-f0-9]{32}$/))),
          ),
          imageUrl: Schema.String,
          secretId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^las:secret:[a-f0-9]{32}$/)),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['environment', 'environmentSecrets', 'imageUrl', 'secretId'].includes(key),
          ),
        ),
      ),
    ),
    createdBy: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    createdTime: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ),
    ),
    description: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    errorConfig: Schema.NullOr(
      Schema.StructWithRest(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
            ),
          ),
          manualRetry: Schema.optionalKey(Schema.Boolean),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['email', 'manualRetry'].includes(key)),
        ),
      ),
    ),
    name: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    numberOfRunningExecutions: Schema.Number.check(Schema.isInt()),
    updatedBy: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    updatedTime: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ),
    ),
    workflowId: Schema.String.check(Schema.isPattern(/^las:workflow:[a-f0-9]{32}$/)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'completedConfig',
          'createdBy',
          'createdTime',
          'description',
          'errorConfig',
          'name',
          'numberOfRunningExecutions',
          'updatedBy',
          'updatedTime',
          'workflowId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Workflow' })

export type Workflow = Schema.Schema.Type<typeof WorkflowSchema>

export const WorkflowExecutionSchema = Schema.StructWithRest(
  Schema.Struct({
    completedBy: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.String.check(Schema.isPattern(/^las:user:[a-f0-9]{32}$/)),
          Schema.String.check(Schema.isPattern(/^las:app-client:[a-z0-9-_]+$/)),
        ]),
      ),
    ),
    completedTaskLogId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isPattern(/^las:log:[a-f0-9]{32}$/))),
    ),
    endTime: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ),
    ),
    events: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
    executionId: Schema.String.check(Schema.isPattern(/^las:workflow-execution:[a-f0-9]{32}$/)),
    input: Schema.NullOr(Schema.Struct({})),
    logId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isPattern(/^las:log:[a-f0-9]{32}$/))),
    ),
    output: Schema.NullOr(Schema.Struct({})),
    startTime: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
        ),
      ),
    ),
    status: Schema.Literals(['running', 'succeeded', 'failed', 'rejected', 'retry', 'error']),
    transitionExecutions: Schema.NullOr(Schema.Struct({})),
    workflowId: Schema.String.check(Schema.isPattern(/^las:workflow:[a-f0-9]{32}$/)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'completedBy',
          'completedTaskLogId',
          'endTime',
          'events',
          'executionId',
          'input',
          'logId',
          'output',
          'startTime',
          'status',
          'transitionExecutions',
          'workflowId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'WorkflowExecution' })

export type WorkflowExecution = Schema.Schema.Type<typeof WorkflowExecutionSchema>

export const WorkflowExecutionsSchema = Schema.StructWithRest(
  Schema.Struct({
    executions: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          completedBy: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.String.check(Schema.isPattern(/^las:user:[a-f0-9]{32}$/)),
                Schema.String.check(Schema.isPattern(/^las:app-client:[a-z0-9-_]+$/)),
              ]),
            ),
          ),
          completedTaskLogId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isPattern(/^las:log:[a-f0-9]{32}$/))),
          ),
          endTime: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
              ),
            ),
          ),
          events: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          executionId: Schema.String.check(
            Schema.isPattern(/^las:workflow-execution:[a-f0-9]{32}$/),
          ),
          input: Schema.NullOr(Schema.Struct({})),
          logId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isPattern(/^las:log:[a-f0-9]{32}$/))),
          ),
          output: Schema.NullOr(Schema.Struct({})),
          startTime: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
              ),
            ),
          ),
          status: Schema.Literals(['running', 'succeeded', 'failed', 'rejected', 'retry', 'error']),
          transitionExecutions: Schema.NullOr(Schema.Struct({})),
          workflowId: Schema.String.check(Schema.isPattern(/^las:workflow:[a-f0-9]{32}$/)),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'completedBy',
              'completedTaskLogId',
              'endTime',
              'events',
              'executionId',
              'input',
              'logId',
              'output',
              'startTime',
              'status',
              'transitionExecutions',
              'workflowId',
            ].includes(key),
          ),
        ),
      ),
    ),
    nextToken: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    order: Schema.optionalKey(Schema.Literals(['ascending', 'descending'])),
    sortBy: Schema.optionalKey(Schema.Literals(['startTime', 'endTime'])),
    status: Schema.optionalKey(
      Schema.Array(
        Schema.Literals(['running', 'succeeded', 'failed', 'rejected', 'retry', 'error']),
      ),
    ),
    workflowId: Schema.String.check(Schema.isPattern(/^las:workflow:[a-f0-9]{32}$/)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['executions', 'nextToken', 'order', 'sortBy', 'status', 'workflowId'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'WorkflowExecutions' })

export type WorkflowExecutions = Schema.Schema.Type<typeof WorkflowExecutionsSchema>

export const WorkflowsSchema = Schema.StructWithRest(
  Schema.Struct({
    nextToken: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ),
    workflows: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          completedConfig: Schema.NullOr(
            Schema.StructWithRest(
              Schema.Struct({
                environment: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                environmentSecrets: Schema.optionalKey(
                  Schema.Array(Schema.String.check(Schema.isPattern(/^las:secret:[a-f0-9]{32}$/))),
                ),
                imageUrl: Schema.String,
                secretId: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^las:secret:[a-f0-9]{32}$/)),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['environment', 'environmentSecrets', 'imageUrl', 'secretId'].includes(key),
                ),
              ),
            ),
          ),
          createdBy: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          createdTime: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
              ),
            ),
          ),
          description: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          errorConfig: Schema.NullOr(
            Schema.StructWithRest(
              Schema.Struct({
                email: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/,
                    ),
                  ),
                ),
                manualRetry: Schema.optionalKey(Schema.Boolean),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['email', 'manualRetry'].includes(key)),
              ),
            ),
          ),
          name: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          numberOfRunningExecutions: Schema.Number.check(Schema.isInt()),
          updatedBy: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          updatedTime: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
              ),
            ),
          ),
          workflowId: Schema.String.check(Schema.isPattern(/^las:workflow:[a-f0-9]{32}$/)),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'completedConfig',
              'createdBy',
              'createdTime',
              'description',
              'errorConfig',
              'name',
              'numberOfRunningExecutions',
              'updatedBy',
              'updatedTime',
              'workflowId',
            ].includes(key),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['nextToken', 'workflows'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Workflows' })

export type Workflows = Schema.Schema.Type<typeof WorkflowsSchema>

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
