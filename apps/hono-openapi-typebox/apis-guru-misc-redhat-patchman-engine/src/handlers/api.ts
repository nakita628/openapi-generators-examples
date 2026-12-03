import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(ControllersAdvisoriesResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('advisory_type'),
              Type.Literal('synopsis'),
              Type.Literal('public_date'),
              Type.Literal('applicable_systems'),
            ]),
          ),
          search: Type.Optional(Type.String()),
          'filter[id]': Type.Optional(Type.String()),
          'filter[description]': Type.Optional(Type.String()),
          'filter[public_date]': Type.Optional(Type.String()),
          'filter[synopsis]': Type.Optional(Type.String()),
          'filter[advisory_type]': Type.Optional(Type.String()),
          'filter[severity]': Type.Optional(Type.String()),
          'filter[applicable_systems]': Type.Optional(Type.String()),
          tags: Type.Optional(Type.Array(Type.String())),
          'filter[system_profile][sap_system]': Type.Optional(Type.String()),
          'filter[system_profile][sap_sids][in]': Type.Optional(Type.Array(Type.String())),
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
              schema: resolver(toStandardSchemaV1(ControllersAdvisoryDetailResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me details an advisory by given advisory name',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advisory_id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(ControllersAdvisorySystemsResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me systems on which the given advisory is applicable',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advisory_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('id'),
              Type.Literal('display_name'),
              Type.Literal('last_evaluation'),
              Type.Literal('last_upload'),
              Type.Literal('rhsa_count'),
              Type.Literal('rhba_count'),
              Type.Literal('rhea_count'),
              Type.Literal('other_count'),
              Type.Literal('stale'),
            ]),
          ),
          search: Type.Optional(Type.String()),
          'filter[id]': Type.Optional(Type.String()),
          'filter[insights_id]': Type.Optional(Type.String()),
          'filter[display_name]': Type.Optional(Type.String()),
          'filter[last_evaluation]': Type.Optional(Type.String()),
          'filter[last_upload]': Type.Optional(Type.String()),
          'filter[rhsa_count]': Type.Optional(Type.String()),
          'filter[rhba_count]': Type.Optional(Type.String()),
          'filter[rhea_count]': Type.Optional(Type.String()),
          'filter[other_count]': Type.Optional(Type.String()),
          'filter[stale]': Type.Optional(Type.String()),
          'filter[stale_timestamp]': Type.Optional(Type.String()),
          'filter[stale_warning_timestamp]': Type.Optional(Type.String()),
          'filter[culled_timestamp]': Type.Optional(Type.String()),
          'filter[created]': Type.Optional(Type.String()),
          tags: Type.Optional(Type.Array(Type.String())),
          'filter[system_profile][sap_system]': Type.Optional(Type.String()),
          'filter[system_profile][sap_sids][in]': Type.Optional(Type.Array(Type.String())),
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
              schema: resolver(toStandardSchemaV1(Type.Array(ControllersAdvisoryInlineItemSchema))),
            },
            'text/csv': {
              schema: resolver(toStandardSchemaV1(Type.Array(ControllersAdvisoryInlineItemSchema))),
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
      toStandardSchemaV1(
        Type.Object({
          search: Type.Optional(Type.String()),
          'filter[id]': Type.Optional(Type.String()),
          'filter[description]': Type.Optional(Type.String()),
          'filter[public_date]': Type.Optional(Type.String()),
          'filter[synopsis]': Type.Optional(Type.String()),
          'filter[advisory_type]': Type.Optional(Type.String()),
          'filter[severity]': Type.Optional(Type.String()),
          'filter[applicable_systems]': Type.Optional(Type.String()),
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
              schema: resolver(toStandardSchemaV1(Type.Array(ControllersSystemInlineItemSchema))),
            },
            'text/csv': {
              schema: resolver(toStandardSchemaV1(Type.Array(ControllersSystemInlineItemSchema))),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Export systems for my account',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ advisory_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          search: Type.Optional(Type.String()),
          'filter[id]': Type.Optional(Type.String()),
          'filter[display_name]': Type.Optional(Type.String()),
          'filter[last_evaluation]': Type.Optional(Type.String()),
          'filter[last_upload]': Type.Optional(Type.String()),
          'filter[rhsa_count]': Type.Optional(Type.String()),
          'filter[rhba_count]': Type.Optional(Type.String()),
          'filter[rhea_count]': Type.Optional(Type.String()),
          'filter[other_count]': Type.Optional(Type.String()),
          'filter[stale]': Type.Optional(Type.String()),
          'filter[packages_installed]': Type.Optional(Type.String()),
          'filter[packages_updatable]': Type.Optional(Type.String()),
          'filter[system_profile][sap_system]': Type.Optional(Type.String()),
          'filter[system_profile][sap_sids][in]': Type.Optional(Type.Array(Type.String())),
          tags: Type.Optional(Type.Array(Type.String())),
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
              schema: resolver(toStandardSchemaV1(Type.Array(ControllersPackageItemSchema))),
            },
            'text/csv': {
              schema: resolver(toStandardSchemaV1(Type.Array(ControllersPackageItemSchema))),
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
      toStandardSchemaV1(
        Type.Object({
          sort: Type.Optional(
            Type.Union([
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('systems_installed'),
              Type.Literal('systems_updatable'),
            ]),
          ),
          search: Type.Optional(Type.String()),
          'filter[name]': Type.Optional(Type.String()),
          'filter[systems_installed]': Type.Optional(Type.String()),
          'filter[systems_updatable]': Type.Optional(Type.String()),
          'filter[summary]': Type.Optional(Type.String()),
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
              schema: resolver(toStandardSchemaV1(Type.Array(ControllersPackageSystemItemSchema))),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me all my systems which have a package installed',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ package_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'filter[system_profile][sap_system]': Type.Optional(Type.String()),
          'filter[system_profile][sap_sids][in]': Type.Optional(Type.Array(Type.String())),
          tags: Type.Optional(Type.Array(Type.String())),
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
              schema: resolver(toStandardSchemaV1(Type.Array(ControllersSystemInlineItemSchema))),
            },
            'text/csv': {
              schema: resolver(toStandardSchemaV1(Type.Array(ControllersSystemInlineItemSchema))),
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
      toStandardSchemaV1(
        Type.Object({
          search: Type.Optional(Type.String()),
          'filter[id]': Type.Optional(Type.String()),
          'filter[display_name]': Type.Optional(Type.String()),
          'filter[last_evaluation]': Type.Optional(Type.String()),
          'filter[last_upload]': Type.Optional(Type.String()),
          'filter[rhsa_count]': Type.Optional(Type.String()),
          'filter[rhba_count]': Type.Optional(Type.String()),
          'filter[rhea_count]': Type.Optional(Type.String()),
          'filter[other_count]': Type.Optional(Type.String()),
          'filter[stale]': Type.Optional(Type.String()),
          'filter[packages_installed]': Type.Optional(Type.String()),
          'filter[packages_updatable]': Type.Optional(Type.String()),
          'filter[system_profile][sap_system]': Type.Optional(Type.String()),
          'filter[system_profile][sap_sids][in]': Type.Optional(Type.Array(Type.String())),
          tags: Type.Optional(Type.Array(Type.String())),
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
                toStandardSchemaV1(Type.Array(ControllersSystemAdvisoriesDBLookupSchema)),
              ),
            },
            'text/csv': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(ControllersSystemAdvisoriesDBLookupSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Export applicable advisories for all my systems',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ inventory_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          search: Type.Optional(Type.String()),
          'filter[id]': Type.Optional(Type.String()),
          'filter[description]': Type.Optional(Type.String()),
          'filter[public_date]': Type.Optional(Type.String()),
          'filter[synopsis]': Type.Optional(Type.String()),
          'filter[advisory_type]': Type.Optional(Type.String()),
          'filter[severity]': Type.Optional(Type.String()),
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
                toStandardSchemaV1(Type.Array(ControllersSystemPackageInlineSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me details about a system packages by given inventory id',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ inventory_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          search: Type.Optional(Type.String()),
          'filter[name]': Type.Optional(Type.String()),
          'filter[description]': Type.Optional(Type.String()),
          'filter[evra]': Type.Optional(Type.String()),
          'filter[summary]': Type.Optional(Type.String()),
          'filter[updatable]': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
              schema: resolver(toStandardSchemaV1(ControllersPackagesResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('systems_installed'),
              Type.Literal('systems_updatable'),
            ]),
          ),
          search: Type.Optional(Type.String()),
          'filter[name]': Type.Optional(Type.String()),
          'filter[systems_installed]': Type.Optional(Type.String()),
          'filter[systems_updatable]': Type.Optional(Type.String()),
          'filter[summary]': Type.Optional(Type.String()),
          tags: Type.Optional(Type.Array(Type.String())),
          'filter[system_profile][sap_system]': Type.Optional(Type.String()),
          'filter[system_profile][sap_sids][in]': Type.Optional(Type.Array(Type.String())),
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
              schema: resolver(toStandardSchemaV1(ControllersPackageDetailResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me metadata of selected package',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ package_name: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(ControllersPackageSystemsResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me all my systems which have a package installed',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ package_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          tags: Type.Optional(Type.Array(Type.String())),
          'filter[system_profile][sap_system]': Type.Optional(Type.String()),
          'filter[system_profile][sap_sids][in]': Type.Optional(Type.Array(Type.String())),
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
              schema: resolver(toStandardSchemaV1(ControllersPackageVersionsResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me all package versions installed on some system',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ package_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(ControllersSystemsResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('id'),
              Type.Literal('display_name'),
              Type.Literal('last_evaluation'),
              Type.Literal('last_upload'),
              Type.Literal('rhsa_count'),
              Type.Literal('rhba_count'),
              Type.Literal('rhea_count'),
              Type.Literal('other_count'),
              Type.Literal('stale'),
              Type.Literal('packages_installed'),
              Type.Literal('packages_updatable'),
            ]),
          ),
          search: Type.Optional(Type.String()),
          'filter[insights_id]': Type.Optional(Type.String()),
          'filter[id]': Type.Optional(Type.String()),
          'filter[display_name]': Type.Optional(Type.String()),
          'filter[last_evaluation]': Type.Optional(Type.String()),
          'filter[last_upload]': Type.Optional(Type.String()),
          'filter[rhsa_count]': Type.Optional(Type.String()),
          'filter[rhba_count]': Type.Optional(Type.String()),
          'filter[rhea_count]': Type.Optional(Type.String()),
          'filter[other_count]': Type.Optional(Type.String()),
          'filter[stale]': Type.Optional(Type.String()),
          'filter[packages_installed]': Type.Optional(Type.String()),
          'filter[packages_updatable]': Type.Optional(Type.String()),
          'filter[stale_timestamp]': Type.Optional(Type.String()),
          'filter[stale_warning_timestamp]': Type.Optional(Type.String()),
          'filter[culled_timestamp]': Type.Optional(Type.String()),
          'filter[created]': Type.Optional(Type.String()),
          tags: Type.Optional(Type.Array(Type.String())),
          'filter[system_profile][sap_system]': Type.Optional(Type.String()),
          'filter[system_profile][sap_sids][in]': Type.Optional(Type.Array(Type.String())),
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
              schema: resolver(toStandardSchemaV1(ControllersSystemDetailResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me details about a system by given inventory id',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ inventory_id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ inventory_id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(ControllersSystemAdvisoriesResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me advisories for a system by given inventory id',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ inventory_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('type'),
              Type.Literal('synopsis'),
              Type.Literal('public_date'),
            ]),
          ),
          search: Type.Optional(Type.String()),
          'filter[id]': Type.Optional(Type.String()),
          'filter[description]': Type.Optional(Type.String()),
          'filter[public_date]': Type.Optional(Type.String()),
          'filter[synopsis]': Type.Optional(Type.String()),
          'filter[advisory_type]': Type.Optional(Type.String()),
          'filter[severity]': Type.Optional(Type.String()),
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
              schema: resolver(toStandardSchemaV1(ControllersSystemPackageResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'Show me details about a system packages by given inventory id',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ inventory_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search: Type.Optional(Type.String()),
          'filter[name]': Type.Optional(Type.String()),
          'filter[description]': Type.Optional(Type.String()),
          'filter[evra]': Type.Optional(Type.String()),
          'filter[summary]': Type.Optional(Type.String()),
          'filter[updatable]': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
              schema: resolver(toStandardSchemaV1(ControllersAdvisoriesSystemsResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'View advisory-system pairs for selected systems and advisories',
    }),
    validator('json', toStandardSchemaV1(ControllersSystemsAdvisoriesRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(ControllersSystemsAdvisoriesResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ RhIdentity: [] }],
      summary: 'View system-advisory pairs for selected systems and advisories',
    }),
    validator('json', toStandardSchemaV1(ControllersSystemsAdvisoriesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
