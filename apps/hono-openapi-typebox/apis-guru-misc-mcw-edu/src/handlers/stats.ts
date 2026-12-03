import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const statsHandler = new Hono()
  .get(
    '/stats/count/activeObject/:speciesTypeKey/:dateYYYYMMDD',
    describeRoute({
      operationId: 'getActiveObjectCountUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Count of active objects by type, for specified species and date',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          speciesTypeKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          dateYYYYMMDD: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/count/geneType/:speciesTypeKey/:dateYYYYMMDD',
    describeRoute({
      operationId: 'getGeneTypeCountUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Count of gene types, for specified species and date',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          speciesTypeKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          dateYYYYMMDD: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/count/objectStatus/:speciesTypeKey/:dateYYYYMMDD',
    describeRoute({
      operationId: 'getObjectStatusCountUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Count of objects with given status, for specified species and date',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          speciesTypeKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          dateYYYYMMDD: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/count/objectWithRefSeq/:speciesTypeKey/:dateYYYYMMDD',
    describeRoute({
      operationId: 'getObjectsWithRefSeqCountUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary:
        'Count of objects with reference sequence(s), by object type, for specified species and date',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          speciesTypeKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          dateYYYYMMDD: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/count/objectWithReference/:speciesTypeKey/:dateYYYYMMDD',
    describeRoute({
      operationId: 'getObjectsWithReferenceCountUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Count of objects with reference, by object type, for specified species and date',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          speciesTypeKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          dateYYYYMMDD: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/count/objectWithXdb/:speciesTypeKey/:objectKey/:dateYYYYMMDD',
    describeRoute({
      operationId: 'getObjectsWithXDBsCountUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary:
        'Count of objects with external database ids, by database id, for specified species, object type and date',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          speciesTypeKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          objectKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          dateYYYYMMDD: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/count/proteinInteraction/:speciesTypeKey/:dateYYYYMMDD',
    describeRoute({
      operationId: 'getProteinInteractionCountUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Count of protein interactions, for specified species and date',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          speciesTypeKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          dateYYYYMMDD: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/count/qtlInheritanceType/:speciesTypeKey/:dateYYYYMMDD',
    describeRoute({
      operationId: 'getQtlInheritanceTypeCountUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Count of strains, by qtl inheritance type, for specified species and date',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          speciesTypeKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          dateYYYYMMDD: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/count/retiredObject/:speciesTypeKey/:dateYYYYMMDD',
    describeRoute({
      operationId: 'getRetiredObjectCountUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Count of retired objects by type, for specified species and date',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          speciesTypeKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          dateYYYYMMDD: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/count/strainType/:speciesTypeKey/:dateYYYYMMDD',
    describeRoute({
      operationId: 'getStrainTypeCountUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Count of strain types, for specified species and date',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          speciesTypeKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          dateYYYYMMDD: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/count/withdrawnObject/:speciesTypeKey/:dateYYYYMMDD',
    describeRoute({
      operationId: 'getWithdrawnObjectCountUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Count of withdrawn objects by type, for specified species and date',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          speciesTypeKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          dateYYYYMMDD: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/count/xdb/:speciesTypeKey/:dateYYYYMMDD',
    describeRoute({
      operationId: 'getXdbsCountUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Count of external database ids, for specied species and date',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          speciesTypeKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          dateYYYYMMDD: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/diff/activeObject/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    describeRoute({
      operationId: 'getActiveObjectDiffUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Count difference of active objects, by type, for specified species and date range',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          speciesTypeKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          dateFromYYYYMMDD: Type.String(),
          dateToYYYYMMDD: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/diff/geneType/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    describeRoute({
      operationId: 'getGeneTypeDiffUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Count difference of gene types, for specified species and date range',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          speciesTypeKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          dateFromYYYYMMDD: Type.String(),
          dateToYYYYMMDD: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/diff/objectStatus/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    describeRoute({
      operationId: 'getObjectStatusDiffUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary:
        'Count difference of objects with given status, for specified species and date range',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          speciesTypeKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          dateFromYYYYMMDD: Type.String(),
          dateToYYYYMMDD: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/diff/objectWithRefSeq/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    describeRoute({
      operationId: 'getObjectsWithRefSeqDiffUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary:
        'Count difference of objects with reference sequence(s), by object type, for specified species and date range',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          speciesTypeKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          dateFromYYYYMMDD: Type.String(),
          dateToYYYYMMDD: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/diff/objectWithReference/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    describeRoute({
      operationId: 'getObjectsWithReferenceDiffUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary:
        'Count difference of objects with reference, by object type, for specified species and date range',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          speciesTypeKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          dateFromYYYYMMDD: Type.String(),
          dateToYYYYMMDD: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/diff/objectWithXdb/:speciesTypeKey/:objectKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    describeRoute({
      operationId: 'getObjectsWithXDBsDiffUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary:
        'Count difference of objects with external database ids, by database id, for specified species, object type and date range',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          speciesTypeKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          objectKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          dateFromYYYYMMDD: Type.String(),
          dateToYYYYMMDD: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/diff/proteinInteraction/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    describeRoute({
      operationId: 'getProteinInteractionDiffUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Count difference of protein interactions, for specified species and date range',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          speciesTypeKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          dateFromYYYYMMDD: Type.String(),
          dateToYYYYMMDD: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/diff/qtlInheritanceType/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    describeRoute({
      operationId: 'getQtlInheritanceTypeDiffUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary:
        'Count difference of strains, by qtl inheritance type, for specified species and date range',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          speciesTypeKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          dateFromYYYYMMDD: Type.String(),
          dateToYYYYMMDD: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/diff/retiredObject/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    describeRoute({
      operationId: 'getRetiredObjectDiffUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Count difference of retired objects, by type, for specified species and date range',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          speciesTypeKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          dateFromYYYYMMDD: Type.String(),
          dateToYYYYMMDD: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/diff/strainType/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    describeRoute({
      operationId: 'getStrainTypeDiffUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Count difference of strain types, for specified species and date range',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          speciesTypeKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          dateFromYYYYMMDD: Type.String(),
          dateToYYYYMMDD: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/diff/withdrawnObject/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    describeRoute({
      operationId: 'getWithdrawnObjectDiffUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary:
        'Count difference of withdrawn objects, by type, for specified species and date range',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          speciesTypeKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          dateFromYYYYMMDD: Type.String(),
          dateToYYYYMMDD: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/diff/xdb/:speciesTypeKey/:dateFromYYYYMMDD/:dateToYYYYMMDD',
    describeRoute({
      operationId: 'getXdbsDiffUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Count difference of external database ids, for specified species and date range',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          speciesTypeKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          dateFromYYYYMMDD: Type.String(),
          dateToYYYYMMDD: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/term/:accId/:filterAccId',
    describeRoute({
      operationId: 'getTermStatsUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Integer()))),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'getTermStats',
      tags: ['Statistics'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accId: Type.String(), filterAccId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
