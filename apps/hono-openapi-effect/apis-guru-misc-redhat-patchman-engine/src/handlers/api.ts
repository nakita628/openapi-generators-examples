import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ControllersAdvisoriesResponseSchema,
  ControllersAdvisoriesSystemsResponseSchema,
  ControllersAdvisoryDetailResponseSchema,
  ControllersAdvisoryInlineItemSchema,
  ControllersAdvisorySystemsResponseSchema,
  ControllersPackageDetailResponseSchema,
  ControllersPackageItemSchema,
  ControllersPackageSystemItemSchema,
  ControllersPackageSystemsResponseSchema,
  ControllersPackageVersionsResponseSchema,
  ControllersPackagesResponseSchema,
  ControllersSystemAdvisoriesDBLookupSchema,
  ControllersSystemAdvisoriesResponseSchema,
  ControllersSystemDetailResponseSchema,
  ControllersSystemInlineItemSchema,
  ControllersSystemPackageInlineSchema,
  ControllersSystemPackageResponseSchema,
  ControllersSystemsAdvisoriesRequestSchema,
  ControllersSystemsAdvisoriesResponseSchema,
  ControllersSystemsResponseSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/patch/v1/advisories',
    describeRoute({
      description: 'Show me all applicable advisories for all my systems',
      operationId: 'listAdvisories',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ControllersAdvisoriesResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me all applicable advisories for all my systems',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
          sort: Schema.optionalKey(
            Schema.Literals([
              'id',
              'name',
              'advisory_type',
              'synopsis',
              'public_date',
              'applicable_systems',
            ]),
          ),
          search: Schema.optionalKey(Schema.String),
          'filter[id]': Schema.optionalKey(Schema.String),
          'filter[description]': Schema.optionalKey(Schema.String),
          'filter[public_date]': Schema.optionalKey(Schema.String),
          'filter[synopsis]': Schema.optionalKey(Schema.String),
          'filter[advisory_type]': Schema.optionalKey(Schema.String),
          'filter[severity]': Schema.optionalKey(Schema.String),
          'filter[applicable_systems]': Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[system_profile][sap_system]': Schema.optionalKey(Schema.String),
          'filter[system_profile][sap_sids][in]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/advisories/:advisory_id',
    describeRoute({
      description: 'Show me details an advisory by given advisory name',
      operationId: 'detailAdvisory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ControllersAdvisoryDetailResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me details an advisory by given advisory name',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ advisory_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/advisories/:advisory_id/systems',
    describeRoute({
      description: 'Show me systems on which the given advisory is applicable',
      operationId: 'listAdvisorySystems',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ControllersAdvisorySystemsResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me systems on which the given advisory is applicable',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ advisory_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
          sort: Schema.optionalKey(
            Schema.Literals([
              'id',
              'display_name',
              'last_evaluation',
              'last_upload',
              'rhsa_count',
              'rhba_count',
              'rhea_count',
              'other_count',
              'stale',
            ]),
          ),
          search: Schema.optionalKey(Schema.String),
          'filter[id]': Schema.optionalKey(Schema.String),
          'filter[insights_id]': Schema.optionalKey(Schema.String),
          'filter[display_name]': Schema.optionalKey(Schema.String),
          'filter[last_evaluation]': Schema.optionalKey(Schema.String),
          'filter[last_upload]': Schema.optionalKey(Schema.String),
          'filter[rhsa_count]': Schema.optionalKey(Schema.String),
          'filter[rhba_count]': Schema.optionalKey(Schema.String),
          'filter[rhea_count]': Schema.optionalKey(Schema.String),
          'filter[other_count]': Schema.optionalKey(Schema.String),
          'filter[stale]': Schema.optionalKey(Schema.String),
          'filter[stale_timestamp]': Schema.optionalKey(Schema.String),
          'filter[stale_warning_timestamp]': Schema.optionalKey(Schema.String),
          'filter[culled_timestamp]': Schema.optionalKey(Schema.String),
          'filter[created]': Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[system_profile][sap_system]': Schema.optionalKey(Schema.String),
          'filter[system_profile][sap_sids][in]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/export/advisories',
    describeRoute({
      description: 'Export applicable advisories for all my systems',
      operationId: 'exportAdvisories',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(ControllersAdvisoryInlineItemSchema)),
              ),
            },
            'text/csv': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(ControllersAdvisoryInlineItemSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Export applicable advisories for all my systems',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          'filter[id]': Schema.optionalKey(Schema.String),
          'filter[description]': Schema.optionalKey(Schema.String),
          'filter[public_date]': Schema.optionalKey(Schema.String),
          'filter[synopsis]': Schema.optionalKey(Schema.String),
          'filter[advisory_type]': Schema.optionalKey(Schema.String),
          'filter[severity]': Schema.optionalKey(Schema.String),
          'filter[applicable_systems]': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/export/advisories/:advisory_id/systems',
    describeRoute({
      description: 'Export systems for my account',
      operationId: 'exportAdvisorySystems',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(ControllersSystemInlineItemSchema)),
              ),
            },
            'text/csv': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(ControllersSystemInlineItemSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Export systems for my account',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ advisory_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          'filter[id]': Schema.optionalKey(Schema.String),
          'filter[display_name]': Schema.optionalKey(Schema.String),
          'filter[last_evaluation]': Schema.optionalKey(Schema.String),
          'filter[last_upload]': Schema.optionalKey(Schema.String),
          'filter[rhsa_count]': Schema.optionalKey(Schema.String),
          'filter[rhba_count]': Schema.optionalKey(Schema.String),
          'filter[rhea_count]': Schema.optionalKey(Schema.String),
          'filter[other_count]': Schema.optionalKey(Schema.String),
          'filter[stale]': Schema.optionalKey(Schema.String),
          'filter[packages_installed]': Schema.optionalKey(Schema.String),
          'filter[packages_updatable]': Schema.optionalKey(Schema.String),
          'filter[system_profile][sap_system]': Schema.optionalKey(Schema.String),
          'filter[system_profile][sap_sids][in]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/export/packages',
    describeRoute({
      description: 'Show me all installed packages across my systems',
      operationId: 'exportPackages',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(ControllersPackageItemSchema)),
              ),
            },
            'text/csv': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(ControllersPackageItemSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me all installed packages across my systems',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.optionalKey(
            Schema.Literals(['id', 'name', 'systems_installed', 'systems_updatable']),
          ),
          search: Schema.optionalKey(Schema.String),
          'filter[name]': Schema.optionalKey(Schema.String),
          'filter[systems_installed]': Schema.optionalKey(Schema.String),
          'filter[systems_updatable]': Schema.optionalKey(Schema.String),
          'filter[summary]': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/export/packages/:package_name/systems',
    describeRoute({
      description: 'Show me all my systems which have a package installed',
      operationId: 'exportPackageSystems',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(ControllersPackageSystemItemSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me all my systems which have a package installed',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ package_name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[system_profile][sap_system]': Schema.optionalKey(Schema.String),
          'filter[system_profile][sap_sids][in]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/export/systems',
    describeRoute({
      description: 'Export systems for my account',
      operationId: 'exportSystems',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(ControllersSystemInlineItemSchema)),
              ),
            },
            'text/csv': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(ControllersSystemInlineItemSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Export systems for my account',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          'filter[id]': Schema.optionalKey(Schema.String),
          'filter[display_name]': Schema.optionalKey(Schema.String),
          'filter[last_evaluation]': Schema.optionalKey(Schema.String),
          'filter[last_upload]': Schema.optionalKey(Schema.String),
          'filter[rhsa_count]': Schema.optionalKey(Schema.String),
          'filter[rhba_count]': Schema.optionalKey(Schema.String),
          'filter[rhea_count]': Schema.optionalKey(Schema.String),
          'filter[other_count]': Schema.optionalKey(Schema.String),
          'filter[stale]': Schema.optionalKey(Schema.String),
          'filter[packages_installed]': Schema.optionalKey(Schema.String),
          'filter[packages_updatable]': Schema.optionalKey(Schema.String),
          'filter[system_profile][sap_system]': Schema.optionalKey(Schema.String),
          'filter[system_profile][sap_sids][in]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/export/systems/:inventory_id/advisories',
    describeRoute({
      description: 'Export applicable advisories for all my systems',
      operationId: 'exportSystemAdvisories',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(ControllersSystemAdvisoriesDBLookupSchema)),
              ),
            },
            'text/csv': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(ControllersSystemAdvisoriesDBLookupSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Export applicable advisories for all my systems',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ inventory_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          'filter[id]': Schema.optionalKey(Schema.String),
          'filter[description]': Schema.optionalKey(Schema.String),
          'filter[public_date]': Schema.optionalKey(Schema.String),
          'filter[synopsis]': Schema.optionalKey(Schema.String),
          'filter[advisory_type]': Schema.optionalKey(Schema.String),
          'filter[severity]': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/export/systems/:inventory_id/packages',
    describeRoute({
      description: 'Show me details about a system packages by given inventory id',
      operationId: 'exportSystemPackages',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(ControllersSystemPackageInlineSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me details about a system packages by given inventory id',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ inventory_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          'filter[name]': Schema.optionalKey(Schema.String),
          'filter[description]': Schema.optionalKey(Schema.String),
          'filter[evra]': Schema.optionalKey(Schema.String),
          'filter[summary]': Schema.optionalKey(Schema.String),
          'filter[updatable]': Schema.optionalKey(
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
    '/api/patch/v1/packages/',
    describeRoute({
      description: 'Show me all installed packages across my systems',
      operationId: 'listPackages',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ControllersPackagesResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me all installed packages across my systems',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
          sort: Schema.optionalKey(
            Schema.Literals(['id', 'name', 'systems_installed', 'systems_updatable']),
          ),
          search: Schema.optionalKey(Schema.String),
          'filter[name]': Schema.optionalKey(Schema.String),
          'filter[systems_installed]': Schema.optionalKey(Schema.String),
          'filter[systems_updatable]': Schema.optionalKey(Schema.String),
          'filter[summary]': Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[system_profile][sap_system]': Schema.optionalKey(Schema.String),
          'filter[system_profile][sap_sids][in]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/packages/:package_name',
    describeRoute({
      description: 'Show me metadata of selected package',
      operationId: 'LatestPackage',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ControllersPackageDetailResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me metadata of selected package',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ package_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/packages/:package_name/systems',
    describeRoute({
      description: 'Show me all my systems which have a package installed',
      operationId: 'packageSystems',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ControllersPackageSystemsResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me all my systems which have a package installed',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ package_name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[system_profile][sap_system]': Schema.optionalKey(Schema.String),
          'filter[system_profile][sap_sids][in]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/packages/:package_name/versions',
    describeRoute({
      description: 'Show me all package versions installed on some system',
      operationId: 'packageVersions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ControllersPackageVersionsResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me all package versions installed on some system',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ package_name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/systems',
    describeRoute({
      description: 'Show me all my systems',
      operationId: 'listSystems',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ControllersSystemsResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me all my systems',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
          sort: Schema.optionalKey(
            Schema.Literals([
              'id',
              'display_name',
              'last_evaluation',
              'last_upload',
              'rhsa_count',
              'rhba_count',
              'rhea_count',
              'other_count',
              'stale',
              'packages_installed',
              'packages_updatable',
            ]),
          ),
          search: Schema.optionalKey(Schema.String),
          'filter[insights_id]': Schema.optionalKey(Schema.String),
          'filter[id]': Schema.optionalKey(Schema.String),
          'filter[display_name]': Schema.optionalKey(Schema.String),
          'filter[last_evaluation]': Schema.optionalKey(Schema.String),
          'filter[last_upload]': Schema.optionalKey(Schema.String),
          'filter[rhsa_count]': Schema.optionalKey(Schema.String),
          'filter[rhba_count]': Schema.optionalKey(Schema.String),
          'filter[rhea_count]': Schema.optionalKey(Schema.String),
          'filter[other_count]': Schema.optionalKey(Schema.String),
          'filter[stale]': Schema.optionalKey(Schema.String),
          'filter[packages_installed]': Schema.optionalKey(Schema.String),
          'filter[packages_updatable]': Schema.optionalKey(Schema.String),
          'filter[stale_timestamp]': Schema.optionalKey(Schema.String),
          'filter[stale_warning_timestamp]': Schema.optionalKey(Schema.String),
          'filter[culled_timestamp]': Schema.optionalKey(Schema.String),
          'filter[created]': Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[system_profile][sap_system]': Schema.optionalKey(Schema.String),
          'filter[system_profile][sap_sids][in]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/systems/:inventory_id',
    describeRoute({
      description: 'Show me details about a system by given inventory id',
      operationId: 'detailSystem',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ControllersSystemDetailResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me details about a system by given inventory id',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ inventory_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/patch/v1/systems/:inventory_id',
    describeRoute({
      description: 'Delete system by inventory id',
      operationId: 'deletesystem',
      responses: { '200': { content: {}, description: 'Ok' } },
      security: [{ RhIdentity: [] }],
      summary: 'Delete system by inventory id',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ inventory_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/systems/:inventory_id/advisories',
    describeRoute({
      description: 'Show me advisories for a system by given inventory id',
      operationId: 'listSystemAdvisories',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ControllersSystemAdvisoriesResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me advisories for a system by given inventory id',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ inventory_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
          sort: Schema.optionalKey(
            Schema.Literals(['id', 'name', 'type', 'synopsis', 'public_date']),
          ),
          search: Schema.optionalKey(Schema.String),
          'filter[id]': Schema.optionalKey(Schema.String),
          'filter[description]': Schema.optionalKey(Schema.String),
          'filter[public_date]': Schema.optionalKey(Schema.String),
          'filter[synopsis]': Schema.optionalKey(Schema.String),
          'filter[advisory_type]': Schema.optionalKey(Schema.String),
          'filter[severity]': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/systems/:inventory_id/packages',
    describeRoute({
      description: 'Show me details about a system packages by given inventory id',
      operationId: 'systemPackages',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ControllersSystemPackageResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me details about a system packages by given inventory id',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ inventory_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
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
          offset: Schema.optionalKey(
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
          search: Schema.optionalKey(Schema.String),
          'filter[name]': Schema.optionalKey(Schema.String),
          'filter[description]': Schema.optionalKey(Schema.String),
          'filter[evra]': Schema.optionalKey(Schema.String),
          'filter[summary]': Schema.optionalKey(Schema.String),
          'filter[updatable]': Schema.optionalKey(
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
    '/api/patch/v1/views/advisories/systems',
    describeRoute({
      description: 'View advisory-system pairs for selected systems and advisories',
      operationId: 'viewAdvisoriesSystems',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ControllersAdvisoriesSystemsResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'View advisory-system pairs for selected systems and advisories',
    }),
    validator('json', Schema.toStandardSchemaV1(ControllersSystemsAdvisoriesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patch/v1/views/systems/advisories',
    describeRoute({
      description: 'View system-advisory pairs for selected systems and advisories',
      operationId: 'viewSystemsAdvisories',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ControllersSystemsAdvisoriesResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'View system-advisory pairs for selected systems and advisories',
    }),
    validator('json', Schema.toStandardSchemaV1(ControllersSystemsAdvisoriesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
