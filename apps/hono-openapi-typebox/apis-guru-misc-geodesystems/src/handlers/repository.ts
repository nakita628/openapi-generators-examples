import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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

export const repositoryHandler = new Hono()
  .get(
    '/repository/entry/show',
    describeRoute({
      description: 'API to call: Extract sheets',
      operationId: 'media_tabular_extractsheet',
      responses: { '200': { description: 'No response was specified' } },
      summary: 'API for Extract sheets',
      tags: ['service/media_tabular_extractsheet'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          output: Type.Optional(Type.String({ default: 'media_tabular_extractsheet' })),
          entryid: Type.String(),
          arg1: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/2017_boulder_election_expenditures',
    describeRoute({
      description: 'API to search for entries of type 2017 Boulder Election Expenditures',
      operationId: 'search_2017_boulder_election_expenditures',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for '2017 Boulder Election Expenditures' entry type",
      tags: ['type/2017_boulder_election_expenditures'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_2017_boulder_election_expenditures.committee': Type.Optional(Type.String()),
          'search.db_2017_boulder_election_expenditures.transaction_date': Type.Optional(
            Type.String(),
          ),
          'search.db_2017_boulder_election_expenditures.name': Type.Optional(Type.String()),
          'search.db_2017_boulder_election_expenditures.street': Type.Optional(Type.String()),
          'search.db_2017_boulder_election_expenditures.city': Type.Optional(Type.String()),
          'search.db_2017_boulder_election_expenditures.state': Type.Optional(Type.String()),
          'search.db_2017_boulder_election_expenditures.zip': Type.Optional(Type.String()),
          'search.db_2017_boulder_election_expenditures.expenditure': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_2017_boulder_election_expenditures.purpose': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/any',
    describeRoute({
      description: 'API to search for entries of type Any file type',
      operationId: 'search_any',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Any file type' entry type",
      tags: ['type/any'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/beforeafter',
    describeRoute({
      description: 'API to search for entries of type Before and After Images',
      operationId: 'search_beforeafter',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Before and After Images' entry type",
      tags: ['type/beforeafter'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/biblio',
    describeRoute({
      description: 'API to search for entries of type Bibliographic Entry',
      operationId: 'search_biblio',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Bibliographic Entry' entry type",
      tags: ['type/biblio'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.biblio.primary_author': Type.Optional(Type.String()),
          'search.biblio.type': Type.Optional(Type.String()),
          'search.biblio.institution': Type.Optional(Type.String()),
          'search.biblio.other_authors': Type.Optional(Type.String()),
          'search.biblio.publication': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/bio_dicom',
    describeRoute({
      description: 'API to search for entries of type DICOM File',
      operationId: 'search_bio_dicom',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'DICOM File' entry type",
      tags: ['type/bio_dicom'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/bio_dicom_test',
    describeRoute({
      description: 'API to search for entries of type DICOM Test File',
      operationId: 'search_bio_dicom_test',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'DICOM Test File' entry type",
      tags: ['type/bio_dicom_test'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.bio_dicom_test.PatientName': Type.Optional(Type.String()),
          'search.bio_dicom_test.PatientID': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/bio_fasta',
    describeRoute({
      description: 'API to search for entries of type FASTA File',
      operationId: 'search_bio_fasta',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'FASTA File' entry type",
      tags: ['type/bio_fasta'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/bio_fastq',
    describeRoute({
      description: 'API to search for entries of type FASTQ File',
      operationId: 'search_bio_fastq',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'FASTQ File' entry type",
      tags: ['type/bio_fastq'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/bio_hmmer_index',
    describeRoute({
      description: 'API to search for entries of type HMMER Index File',
      operationId: 'search_bio_hmmer_index',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'HMMER Index File' entry type",
      tags: ['type/bio_hmmer_index'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/bio_ome_tiff',
    describeRoute({
      description: 'API to search for entries of type OME TIFF File',
      operationId: 'search_bio_ome_tiff',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'OME TIFF File' entry type",
      tags: ['type/bio_ome_tiff'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/bio_ontology_assay',
    describeRoute({
      description: 'API to search for entries of type Assay',
      operationId: 'search_bio_ontology_assay',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Assay' entry type",
      tags: ['type/bio_ontology_assay'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/bio_ontology_cohort',
    describeRoute({
      description: 'API to search for entries of type Cohort',
      operationId: 'search_bio_ontology_cohort',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Cohort' entry type",
      tags: ['type/bio_ontology_cohort'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/bio_ontology_person',
    describeRoute({
      description: 'API to search for entries of type Person',
      operationId: 'search_bio_ontology_person',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Person' entry type",
      tags: ['type/bio_ontology_person'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.bio_ontology_person.gender': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/bio_ontology_sample',
    describeRoute({
      description: 'API to search for entries of type Sample',
      operationId: 'search_bio_ontology_sample',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Sample' entry type",
      tags: ['type/bio_ontology_sample'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/bio_ontology_series',
    describeRoute({
      description: 'API to search for entries of type Series',
      operationId: 'search_bio_ontology_series',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Series' entry type",
      tags: ['type/bio_ontology_series'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/bio_ontology_study',
    describeRoute({
      description: 'API to search for entries of type Study',
      operationId: 'search_bio_ontology_study',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Study' entry type",
      tags: ['type/bio_ontology_study'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/bio_sam',
    describeRoute({
      description: 'API to search for entries of type SAM Data',
      operationId: 'search_bio_sam',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'SAM Data' entry type",
      tags: ['type/bio_sam'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/bio_sf_pdb',
    describeRoute({
      description: 'API to search for entries of type PDB Protein File',
      operationId: 'search_bio_sf_pdb',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'PDB Protein File' entry type",
      tags: ['type/bio_sf_pdb'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/bio_sra',
    describeRoute({
      description: 'API to search for entries of type Sequence Read Archive',
      operationId: 'search_bio_sra',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Sequence Read Archive' entry type",
      tags: ['type/bio_sra'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/bio_stockholm',
    describeRoute({
      description: 'API to search for entries of type Stockholm File',
      operationId: 'search_bio_stockholm',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Stockholm File' entry type",
      tags: ['type/bio_stockholm'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/bio_taxonomy',
    describeRoute({
      description: 'API to search for entries of type Taxonomic Entry',
      operationId: 'search_bio_taxonomy',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Taxonomic Entry' entry type",
      tags: ['type/bio_taxonomy'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.bio_taxonomy.rank': Type.Optional(Type.String()),
          'search.bio_taxonomy.embl_code': Type.Optional(Type.String()),
          'search.bio_taxonomy.division': Type.Optional(Type.String()),
          'search.bio_taxonomy.inherited_div': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'search.bio_taxonomy.aliases': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/blogentry',
    describeRoute({
      description: 'API to search for entries of type Weblog Entry',
      operationId: 'search_blogentry',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Weblog Entry' entry type",
      tags: ['type/blogentry'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.blogentry.blogtext': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/bolder_rental_housing',
    describeRoute({
      description: 'API to search for entries of type Boulder Rental Housing',
      operationId: 'search_bolder_rental_housing',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Boulder Rental Housing' entry type",
      tags: ['type/bolder_rental_housing'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_bolder_rental_housing.propaddr1': Type.Optional(Type.String()),
          'search.db_bolder_rental_housing.rentaltype': Type.Optional(Type.String()),
          'search.db_bolder_rental_housing.bldgtype': Type.Optional(Type.String()),
          'search.db_bolder_rental_housing.dwellunits': Type.Optional(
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
          'search.db_bolder_rental_housing.roomunits': Type.Optional(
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
          'search.db_bolder_rental_housing.neighbrhd': Type.Optional(Type.String()),
          'search.db_bolder_rental_housing.complexnm': Type.Optional(Type.String()),
          'search.db_bolder_rental_housing.name': Type.Optional(Type.String()),
          'search.db_bolder_rental_housing.persontype': Type.Optional(Type.String()),
          'search.db_bolder_rental_housing.company': Type.Optional(Type.String()),
          'search.db_bolder_rental_housing.engcompl': Type.Optional(Type.String()),
          'search.db_bolder_rental_housing.licenseexp': Type.Optional(Type.String()),
          'search.db_bolder_rental_housing.licensenum': Type.Optional(Type.String()),
          'search.db_bolder_rental_housing.ppl1_coname': Type.Optional(Type.String()),
          'search.db_bolder_rental_housing.person_1': Type.Optional(Type.String()),
          'search.db_bolder_rental_housing.ppl1_role': Type.Optional(Type.String()),
          'search.db_bolder_rental_housing.ppl2_coname': Type.Optional(Type.String()),
          'search.db_bolder_rental_housing.person_2': Type.Optional(Type.String()),
          'search.db_bolder_rental_housing.ppl2_role': Type.Optional(Type.String()),
          'search.db_bolder_rental_housing.location': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/bookmarks',
    describeRoute({
      description: 'API to search for entries of type Bookmarks',
      operationId: 'search_bookmarks',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Bookmarks' entry type",
      tags: ['type/bookmarks'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_bookmarks.title': Type.Optional(Type.String()),
          'search.db_bookmarks.url': Type.Optional(Type.String()),
          'search.db_bookmarks.category': Type.Optional(Type.String()),
          'search.db_bookmarks.date': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/boston_crime',
    describeRoute({
      description: 'API to search for entries of type Boston Crime',
      operationId: 'search_boston_crime',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Boston Crime' entry type",
      tags: ['type/boston_crime'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_boston_crime.offense': Type.Optional(Type.String()),
          'search.db_boston_crime.offense_code_group': Type.Optional(Type.String()),
          'search.db_boston_crime.offense_description': Type.Optional(Type.String()),
          'search.db_boston_crime.district': Type.Optional(Type.String()),
          'search.db_boston_crime.reporting_area': Type.Optional(Type.String()),
          'search.db_boston_crime.shooting': Type.Optional(Type.String()),
          'search.db_boston_crime.year': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_boston_crime.month': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_boston_crime.day_of_week': Type.Optional(Type.String()),
          'search.db_boston_crime.hour': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_boston_crime.street': Type.Optional(Type.String()),
          'search.db_boston_crime.location': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/boulder_2017_election_contributions',
    describeRoute({
      description: 'API to search for entries of type Boulder 2017 Election Contributions',
      operationId: 'search_boulder_2017_election_contributions',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Boulder 2017 Election Contributions' entry type",
      tags: ['type/boulder_2017_election_contributions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_boulder_2017_election_contributions.committee': Type.Optional(Type.String()),
          'search.db_boulder_2017_election_contributions.last_name': Type.Optional(Type.String()),
          'search.db_boulder_2017_election_contributions.first_name': Type.Optional(Type.String()),
          'search.db_boulder_2017_election_contributions.street': Type.Optional(Type.String()),
          'search.db_boulder_2017_election_contributions.city': Type.Optional(Type.String()),
          'search.db_boulder_2017_election_contributions.state': Type.Optional(Type.String()),
          'search.db_boulder_2017_election_contributions.zip': Type.Optional(Type.String()),
          'search.db_boulder_2017_election_contributions.contribution_type': Type.Optional(
            Type.String(),
          ),
          'search.db_boulder_2017_election_contributions.from_candidate': Type.Optional(
            Type.String(),
          ),
          'search.db_boulder_2017_election_contributions.date': Type.Optional(Type.String()),
          'search.db_boulder_2017_election_contributions.amount': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_boulder_2017_election_contributions.match_amount': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_boulder_2017_election_contributions.ytd_amount': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_boulder_2017_election_contributions.location': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/boulder_campaign_contributions',
    describeRoute({
      description: 'API to search for entries of type Boulder Campaign Contributions',
      operationId: 'search_boulder_campaign_contributions',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Boulder Campaign Contributions' entry type",
      tags: ['type/boulder_campaign_contributions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_boulder_campaign_contributions.committee': Type.Optional(Type.String()),
          'search.db_boulder_campaign_contributions.type': Type.Optional(Type.String()),
          'search.db_boulder_campaign_contributions.committee_num': Type.Optional(Type.String()),
          'search.db_boulder_campaign_contributions.candidate': Type.Optional(Type.String()),
          'search.db_boulder_campaign_contributions.filing_date': Type.Optional(Type.String()),
          'search.db_boulder_campaign_contributions.amended_date': Type.Optional(Type.String()),
          'search.db_boulder_campaign_contributions.official_filing': Type.Optional(Type.String()),
          'search.db_boulder_campaign_contributions.transaction_date': Type.Optional(Type.String()),
          'search.db_boulder_campaign_contributions.last_name': Type.Optional(Type.String()),
          'search.db_boulder_campaign_contributions.first_name': Type.Optional(Type.String()),
          'search.db_boulder_campaign_contributions.street': Type.Optional(Type.String()),
          'search.db_boulder_campaign_contributions.city': Type.Optional(Type.String()),
          'search.db_boulder_campaign_contributions.state': Type.Optional(Type.String()),
          'search.db_boulder_campaign_contributions.zip': Type.Optional(Type.String()),
          'search.db_boulder_campaign_contributions.contribution': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_boulder_campaign_contributions.contribution_type': Type.Optional(
            Type.String(),
          ),
          'search.db_boulder_campaign_contributions.anonymous': Type.Optional(Type.String()),
          'search.db_boulder_campaign_contributions.from_candidate': Type.Optional(Type.String()),
          'search.db_boulder_campaign_contributions.match': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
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
    '/repository/search/type/boulder_consulting_services',
    describeRoute({
      description: 'API to search for entries of type Boulder Consulting Services Database',
      operationId: 'search_boulder_consulting_services',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Boulder Consulting Services Database' entry type",
      tags: ['type/boulder_consulting_services'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_boulder_consulting_services.fund': Type.Optional(Type.String()),
          'search.db_boulder_consulting_services.department': Type.Optional(Type.String()),
          'search.db_boulder_consulting_services.organization': Type.Optional(Type.String()),
          'search.db_boulder_consulting_services.object': Type.Optional(Type.String()),
          'search.db_boulder_consulting_services.project': Type.Optional(Type.String()),
          'search.db_boulder_consulting_services.account_description': Type.Optional(Type.String()),
          'search.db_boulder_consulting_services.date': Type.Optional(Type.String()),
          'search.db_boulder_consulting_services.amount': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_boulder_consulting_services.purchase_order': Type.Optional(Type.String()),
          'search.db_boulder_consulting_services.vendor_name': Type.Optional(Type.String()),
          'search.db_boulder_consulting_services.comment': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/boulder_county_voter_details',
    describeRoute({
      description: 'API to search for entries of type Boulder County Voter Details',
      operationId: 'search_boulder_county_voter_details',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Boulder County Voter Details' entry type",
      tags: ['type/boulder_county_voter_details'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_boulder_county_voter_details.first_name': Type.Optional(Type.String()),
          'search.db_boulder_county_voter_details.last_name': Type.Optional(Type.String()),
          'search.db_boulder_county_voter_details.registration_date': Type.Optional(Type.String()),
          'search.db_boulder_county_voter_details.last_updated_date': Type.Optional(Type.String()),
          'search.db_boulder_county_voter_details.residential_address': Type.Optional(
            Type.String(),
          ),
          'search.db_boulder_county_voter_details.residential_city': Type.Optional(Type.String()),
          'search.db_boulder_county_voter_details.mailing_zip_code': Type.Optional(Type.String()),
          'search.db_boulder_county_voter_details.voter_status': Type.Optional(Type.String()),
          'search.db_boulder_county_voter_details.party': Type.Optional(Type.String()),
          'search.db_boulder_county_voter_details.gender': Type.Optional(Type.String()),
          'search.db_boulder_county_voter_details.birth_year': Type.Optional(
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
          'search.db_boulder_county_voter_details.precinct_code': Type.Optional(Type.String()),
          'search.db_boulder_county_voter_details.congressional': Type.Optional(Type.String()),
          'search.db_boulder_county_voter_details.state_senate': Type.Optional(Type.String()),
          'search.db_boulder_county_voter_details.state_house': Type.Optional(Type.String()),
          'search.db_boulder_county_voter_details.municipality': Type.Optional(Type.String()),
          'search.db_boulder_county_voter_details.city_ward_district': Type.Optional(Type.String()),
          'search.db_boulder_county_voter_details.school_district': Type.Optional(Type.String()),
          'search.db_boulder_county_voter_details.location': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/boulder_crimes',
    describeRoute({
      description: 'API to search for entries of type Boulder Crime Reports',
      operationId: 'search_boulder_crimes',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Boulder Crime Reports' entry type",
      tags: ['type/boulder_crimes'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_boulder_crimes.offense': Type.Optional(Type.String()),
          'search.db_boulder_crimes.reportdate': Type.Optional(Type.String()),
          'search.db_boulder_crimes.blockadd': Type.Optional(Type.String()),
          'search.db_boulder_crimes.location': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/boulder_emails',
    describeRoute({
      description: 'API to search for entries of type Boulder Council Emails',
      operationId: 'search_boulder_emails',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Boulder Council Emails' entry type",
      tags: ['type/boulder_emails'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_boulder_emails.sent_from': Type.Optional(Type.String()),
          'search.db_boulder_emails.sent_to': Type.Optional(Type.String()),
          'search.db_boulder_emails.sent_cc': Type.Optional(Type.String()),
          'search.db_boulder_emails.received_date': Type.Optional(Type.String()),
          'search.db_boulder_emails.email_subject': Type.Optional(Type.String()),
          'search.db_boulder_emails.plain_text_body': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/boulder_employee_salaries',
    describeRoute({
      description: 'API to search for entries of type Boulder Employee Salaries',
      operationId: 'search_boulder_employee_salaries',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Boulder Employee Salaries' entry type",
      tags: ['type/boulder_employee_salaries'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_boulder_employee_salaries.position_description': Type.Optional(Type.String()),
          'search.db_boulder_employee_salaries.department': Type.Optional(Type.String()),
          'search.db_boulder_employee_salaries.employee_flsa_exempt_y_n': Type.Optional(
            Type.String(),
          ),
          'search.db_boulder_employee_salaries.pay_range_min': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_boulder_employee_salaries.pay_range_max': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_boulder_employee_salaries.employee_hourly_pay_rate': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_boulder_employee_salaries.employee_fte_in_this_position': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_boulder_employee_salaries.employee_annual_base_salary': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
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
    '/repository/search/type/calendar',
    describeRoute({
      description: 'API to search for entries of type Calendar',
      operationId: 'search_calendar',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Calendar' entry type",
      tags: ['type/calendar'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/campaign_donors',
    describeRoute({
      description: 'API to search for entries of type Campaign Donors',
      operationId: 'search_campaign_donors',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Campaign Donors' entry type",
      tags: ['type/campaign_donors'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_campaign_donors.committee': Type.Optional(Type.String()),
          'search.db_campaign_donors.amount': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_campaign_donors.party': Type.Optional(Type.String()),
          'search.db_campaign_donors.donor': Type.Optional(Type.String()),
          'search.db_campaign_donors.gender': Type.Optional(Type.String()),
          'search.db_campaign_donors.city': Type.Optional(Type.String()),
          'search.db_campaign_donors.state': Type.Optional(Type.String()),
          'search.db_campaign_donors.zip_code': Type.Optional(Type.String()),
          'search.db_campaign_donors.employer': Type.Optional(Type.String()),
          'search.db_campaign_donors.occupation': Type.Optional(Type.String()),
          'search.db_campaign_donors.date': Type.Optional(Type.String()),
          'search.db_campaign_donors.location': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/campaign_expenditures',
    describeRoute({
      description: 'API to search for entries of type Campaign Expenditures',
      operationId: 'search_campaign_expenditures',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Campaign Expenditures' entry type",
      tags: ['type/campaign_expenditures'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_campaign_expenditures.committee': Type.Optional(Type.String()),
          'search.db_campaign_expenditures.amount': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_campaign_expenditures.party': Type.Optional(Type.String()),
          'search.db_campaign_expenditures.recipient': Type.Optional(Type.String()),
          'search.db_campaign_expenditures.city': Type.Optional(Type.String()),
          'search.db_campaign_expenditures.state': Type.Optional(Type.String()),
          'search.db_campaign_expenditures.zip_code': Type.Optional(Type.String()),
          'search.db_campaign_expenditures.transaction_date': Type.Optional(Type.String()),
          'search.db_campaign_expenditures.purpose': Type.Optional(Type.String()),
          'search.db_campaign_expenditures.memo_text': Type.Optional(Type.String()),
          'search.db_campaign_expenditures.location': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/cataloglink',
    describeRoute({
      description: 'API to search for entries of type Catalog Link',
      operationId: 'search_cataloglink',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Catalog Link' entry type",
      tags: ['type/cataloglink'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/cdm_grid',
    describeRoute({
      description: 'API to search for entries of type Gridded Data File',
      operationId: 'search_cdm_grid',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Gridded Data File' entry type",
      tags: ['type/cdm_grid'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/chatroom',
    describeRoute({
      description: 'API to search for entries of type Chat Room',
      operationId: 'search_chatroom',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Chat Room' entry type",
      tags: ['type/chatroom'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/colorado_water_rights',
    describeRoute({
      description: 'API to search for entries of type Colorado Water Rights',
      operationId: 'search_colorado_water_rights',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Colorado Water Rights' entry type",
      tags: ['type/colorado_water_rights'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_colorado_water_rights.structure_name': Type.Optional(Type.String()),
          'search.db_colorado_water_rights.structure_type': Type.Optional(Type.String()),
          'search.db_colorado_water_rights.water_source': Type.Optional(Type.String()),
          'search.db_colorado_water_rights.county': Type.Optional(Type.String()),
          'search.db_colorado_water_rights.adjudication_date': Type.Optional(Type.String()),
          'search.db_colorado_water_rights.appropriation_date': Type.Optional(Type.String()),
          'search.db_colorado_water_rights.priority_no': Type.Optional(Type.String()),
          'search.db_colorado_water_rights.decreed_uses': Type.Optional(Type.String()),
          'search.db_colorado_water_rights.net_absolute': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_colorado_water_rights.net_conditional': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_colorado_water_rights.net_apex_absolute': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_colorado_water_rights.net_apex_conditional': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_colorado_water_rights.decreed_units': Type.Optional(Type.String()),
          'search.db_colorado_water_rights.seasonal_limits': Type.Optional(Type.String()),
          'search.db_colorado_water_rights.comments': Type.Optional(Type.String()),
          'search.db_colorado_water_rights.more_information': Type.Optional(Type.String()),
          'search.db_colorado_water_rights.location': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/committee_donations',
    describeRoute({
      description: 'API to search for entries of type Committee Donations',
      operationId: 'search_committee_donations',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Committee Donations' entry type",
      tags: ['type/committee_donations'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_committee_donations.committee': Type.Optional(Type.String()),
          'search.db_committee_donations.amount': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_committee_donations.recipient': Type.Optional(Type.String()),
          'search.db_committee_donations.date': Type.Optional(Type.String()),
          'search.db_committee_donations.city': Type.Optional(Type.String()),
          'search.db_committee_donations.state': Type.Optional(Type.String()),
          'search.db_committee_donations.zip_code': Type.Optional(Type.String()),
          'search.db_committee_donations.employer': Type.Optional(Type.String()),
          'search.db_committee_donations.occupation': Type.Optional(Type.String()),
          'search.db_committee_donations.location': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/community_datahub',
    describeRoute({
      description: 'API to search for entries of type Data Hub',
      operationId: 'search_community_datahub',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Data Hub' entry type",
      tags: ['type/community_datahub'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/community_resource',
    describeRoute({
      description: 'API to search for entries of type Facility',
      operationId: 'search_community_resource',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Facility' entry type",
      tags: ['type/community_resource'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.community_resource.resource_type': Type.Optional(Type.String()),
          'search.community_resource.address': Type.Optional(Type.String()),
          'search.community_resource.city': Type.Optional(Type.String()),
          'search.community_resource.state': Type.Optional(Type.String()),
          'search.community_resource.zipcode': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/construction_permits',
    describeRoute({
      description: 'API to search for entries of type Construction Permits',
      operationId: 'search_construction_permits',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Construction Permits' entry type",
      tags: ['type/construction_permits'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_construction_permits.address': Type.Optional(Type.String()),
          'search.db_construction_permits.case_status': Type.Optional(Type.String()),
          'search.db_construction_permits.category': Type.Optional(Type.String()),
          'search.db_construction_permits.building_uses_and_work_scopes': Type.Optional(
            Type.String(),
          ),
          'search.db_construction_permits.permit_types': Type.Optional(Type.String()),
          'search.db_construction_permits.total_project_value': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_construction_permits.total_subpermit_value': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_construction_permits.applied': Type.Optional(Type.String()),
          'search.db_construction_permits.approved': Type.Optional(Type.String()),
          'search.db_construction_permits.issued': Type.Optional(Type.String()),
          'search.db_construction_permits.co_date': Type.Optional(Type.String()),
          'search.db_construction_permits.completion_date': Type.Optional(Type.String()),
          'search.db_construction_permits.new_res_unit': Type.Optional(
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
          'search.db_construction_permits.existing_res_unit': Type.Optional(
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
          'search.db_construction_permits.affordable_hsg_unit': Type.Optional(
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
          'search.db_construction_permits.new_sf': Type.Optional(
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
          'search.db_construction_permits.remodel_sf': Type.Optional(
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
          'search.db_construction_permits.narrative_description': Type.Optional(Type.String()),
          'search.db_construction_permits.primary_first_name': Type.Optional(Type.String()),
          'search.db_construction_permits.primary_last_name': Type.Optional(Type.String()),
          'search.db_construction_permits.primary_company': Type.Optional(Type.String()),
          'search.db_construction_permits.contractor_first_name': Type.Optional(Type.String()),
          'search.db_construction_permits.contractor_last_name': Type.Optional(Type.String()),
          'search.db_construction_permits.contractor_company': Type.Optional(Type.String()),
          'search.db_construction_permits.owner1_first_name': Type.Optional(Type.String()),
          'search.db_construction_permits.owner1_last_name': Type.Optional(Type.String()),
          'search.db_construction_permits.owner1_company': Type.Optional(Type.String()),
          'search.db_construction_permits.owner2_first_name': Type.Optional(Type.String()),
          'search.db_construction_permits.owner2_last_name': Type.Optional(Type.String()),
          'search.db_construction_permits.owner2_company': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/contact',
    describeRoute({
      description: 'API to search for entries of type Contact List',
      operationId: 'search_contact',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Contact List' entry type",
      tags: ['type/contact'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_contact.name': Type.Optional(Type.String()),
          'search.db_contact.institution': Type.Optional(Type.String()),
          'search.db_contact.email': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/db_co_indicators',
    describeRoute({
      description: 'API to search for entries of type Colorado Health Indicators',
      operationId: 'search_db_co_indicators',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Colorado Health Indicators' entry type",
      tags: ['type/db_co_indicators'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_db_co_indicators.geo_name': Type.Optional(Type.String()),
          'search.db_db_co_indicators.domain': Type.Optional(Type.String()),
          'search.db_db_co_indicators.subdomain': Type.Optional(Type.String()),
          'search.db_db_co_indicators.indicatorName': Type.Optional(Type.String()),
          'search.db_db_co_indicators.description': Type.Optional(Type.String()),
          'search.db_db_co_indicators.measure': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_db_co_indicators.location': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/earth_satellite_landsat',
    describeRoute({
      description: 'API to search for entries of type Landsat Satellite Data',
      operationId: 'search_earth_satellite_landsat',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Landsat Satellite Data' entry type",
      tags: ['type/earth_satellite_landsat'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.earth_satellite_landsat.sensor': Type.Optional(Type.String()),
          'search.earth_satellite_landsat.satellite': Type.Optional(Type.String()),
          'search.earth_satellite_landsat.wrs_path_number': Type.Optional(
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
          'search.earth_satellite_landsat.wrs_row_number': Type.Optional(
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
          'search.earth_satellite_landsat.ground_station': Type.Optional(Type.String()),
          'search.earth_satellite_landsat.archive_version_number': Type.Optional(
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
    '/repository/search/type/faq',
    describeRoute({
      description: 'API to search for entries of type FAQ',
      operationId: 'search_faq',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'FAQ' entry type",
      tags: ['type/faq'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/fec_pacs',
    describeRoute({
      description: 'API to search for entries of type FEC PACs',
      operationId: 'search_fec_pacs',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'FEC PACs' entry type",
      tags: ['type/fec_pacs'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_fec_pacs.committee': Type.Optional(Type.String()),
          'search.db_fec_pacs.total_receipts': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_fec_pacs.beginning_cash': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_fec_pacs.ending_cash': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_fec_pacs.contributions_from_individuals': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_fec_pacs.contributions_from_other_committees': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_fec_pacs.trans_from_affiliates': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_fec_pacs.contributions_to_other_committee': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_fec_pacs.contributions_from_candidate': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_fec_pacs.loans_from_candidate': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_fec_pacs.total_loans_received': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_fec_pacs.total_distributions': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_fec_pacs.transfers_to_affiliates': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_fec_pacs.refunds_to_individuals': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_fec_pacs.refends_to_othercommittees': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_fec_pacs.candidate_loan_repayments': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_fec_pacs.loan_repayments': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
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
    '/repository/search/type/feccandidates',
    describeRoute({
      description: 'API to search for entries of type Candidates',
      operationId: 'search_feccandidates',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Candidates' entry type",
      tags: ['type/feccandidates'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_feccandidates.name': Type.Optional(Type.String()),
          'search.db_feccandidates.party': Type.Optional(Type.String()),
          'search.db_feccandidates.state': Type.Optional(Type.String()),
          'search.db_feccandidates.district': Type.Optional(Type.String()),
          'search.db_feccandidates.gender': Type.Optional(Type.String()),
          'search.db_feccandidates.beginning_cash': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_feccandidates.ending_cash': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_feccandidates.total_receipts': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_feccandidates.total_indivual_contributions': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_feccandidates.transfers_from_committees': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_feccandidates.transfers_to_committees': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_feccandidates.total_disbursements': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_feccandidates.contributions_from_candidate': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_feccandidates.loans_from_candidates': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_feccandidates.other_loans': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_feccandidates.candidate_loan_repayments': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_feccandidates.other_loan_repayments': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_feccandidates.debts_owed_by': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_feccandidates.contributions_from_other_committees': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_feccandidates.contributions_from_party_committees': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_feccandidates.coverage_end_date': Type.Optional(Type.String()),
          'search.db_feccandidates.individual_refunds': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_feccandidates.committee_refunds': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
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
    '/repository/search/type/feed',
    describeRoute({
      description: 'API to search for entries of type RSS/ATOM Feed',
      operationId: 'search_feed',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'RSS/ATOM Feed' entry type",
      tags: ['type/feed'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/file',
    describeRoute({
      description: 'API to search for entries of type File',
      operationId: 'search_file',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'File' entry type",
      tags: ['type/file'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/fits_data',
    describeRoute({
      description: 'API to search for entries of type FITS Data File',
      operationId: 'search_fits_data',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'FITS Data File' entry type",
      tags: ['type/fits_data'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.fits_data.origin': Type.Optional(Type.String()),
          'search.fits_data.telescope': Type.Optional(Type.String()),
          'search.fits_data.instrument': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/ftp',
    describeRoute({
      description: 'API to search for entries of type Remote FTP File View',
      operationId: 'search_ftp',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Remote FTP File View' entry type",
      tags: ['type/ftp'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/gadgets_countdown',
    describeRoute({
      description: 'API to search for entries of type Countdown',
      operationId: 'search_gadgets_countdown',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Countdown' entry type",
      tags: ['type/gadgets_countdown'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/gadgets_stock',
    describeRoute({
      description: 'API to search for entries of type Stock Ticker',
      operationId: 'search_gadgets_stock',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Stock Ticker' entry type",
      tags: ['type/gadgets_stock'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/gadgets_weather',
    describeRoute({
      description: 'API to search for entries of type Weather',
      operationId: 'search_gadgets_weather',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Weather' entry type",
      tags: ['type/gadgets_weather'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/gazeteer_census_tracts',
    describeRoute({
      description: 'API to search for entries of type Census Tracts',
      operationId: 'search_gazeteer_census_tracts',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Census Tracts' entry type",
      tags: ['type/gazeteer_census_tracts'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_gazeteer_census_tracts.state': Type.Optional(Type.String()),
          'search.db_gazeteer_census_tracts.state_fips': Type.Optional(Type.String()),
          'search.db_gazeteer_census_tracts.county_name': Type.Optional(Type.String()),
          'search.db_gazeteer_census_tracts.county_fips': Type.Optional(Type.String()),
          'search.db_gazeteer_census_tracts.census_tract_id': Type.Optional(Type.String()),
          'search.db_gazeteer_census_tracts.full_census_tract_id': Type.Optional(Type.String()),
          'search.db_gazeteer_census_tracts.land_area': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_gazeteer_census_tracts.water_area': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_gazeteer_census_tracts.location': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/gazeteer_counties',
    describeRoute({
      description: 'API to search for entries of type Census Gazeteer Counties',
      operationId: 'search_gazeteer_counties',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Census Gazeteer Counties' entry type",
      tags: ['type/gazeteer_counties'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_gazeteer_counties.state_abbreviation': Type.Optional(Type.String()),
          'search.db_gazeteer_counties.state_fips': Type.Optional(Type.String()),
          'search.db_gazeteer_counties.county_fips': Type.Optional(Type.String()),
          'search.db_gazeteer_counties.full_county_fips': Type.Optional(Type.String()),
          'search.db_gazeteer_counties.county_name': Type.Optional(Type.String()),
          'search.db_gazeteer_counties.area_land': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_gazeteer_counties.area_water': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_gazeteer_counties.location': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/geo_geojson',
    describeRoute({
      description: 'API to search for entries of type GeoJson File',
      operationId: 'search_geo_geojson',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'GeoJson File' entry type",
      tags: ['type/geo_ge'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/geo_geotiff',
    describeRoute({
      description: 'API to search for entries of type GeoTIFF',
      operationId: 'search_geo_geotiff',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'GeoTIFF' entry type",
      tags: ['type/geo_geotiff'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/geo_gpx',
    describeRoute({
      description: 'API to search for entries of type GPX GPS File',
      operationId: 'search_geo_gpx',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'GPX GPS File' entry type",
      tags: ['type/geo_gpx'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.geo_gpx.distance': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.geo_gpx.total_time': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.geo_gpx.moving_time': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.geo_gpx.speed': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.geo_gpx.elevation_gain': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.geo_gpx.elevation_loss': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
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
    '/repository/search/type/geo_hdf5',
    describeRoute({
      description: 'API to search for entries of type HDF5 File',
      operationId: 'search_geo_hdf5',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'HDF5 File' entry type",
      tags: ['type/geo_hdf5'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/geo_kml',
    describeRoute({
      description: 'API to search for entries of type KML/KMZ File',
      operationId: 'search_geo_kml',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'KML/KMZ File' entry type",
      tags: ['type/geo_kml'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/geo_shapefile',
    describeRoute({
      description: 'API to search for entries of type Shapefile',
      operationId: 'search_geo_shapefile',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Shapefile' entry type",
      tags: ['type/geo_shapefile'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/geo_shapefile_fips',
    describeRoute({
      description: 'API to search for entries of type Shapefile with FIPS Code',
      operationId: 'search_geo_shapefile_fips',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Shapefile with FIPS Code' entry type",
      tags: ['type/geo_shapefile_fips'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/glossary',
    describeRoute({
      description: 'API to search for entries of type Glossary',
      operationId: 'search_glossary',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Glossary' entry type",
      tags: ['type/glossary'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/gridaggregation',
    describeRoute({
      description: 'API to search for entries of type Grid Aggregation',
      operationId: 'search_gridaggregation',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Grid Aggregation' entry type",
      tags: ['type/gridaggregation'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/group',
    describeRoute({
      description: 'API to search for entries of type Folder',
      operationId: 'search_group',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Folder' entry type",
      tags: ['type/group'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/hipchat_group',
    describeRoute({
      description: 'API to search for entries of type HipChat Group',
      operationId: 'search_hipchat_group',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'HipChat Group' entry type",
      tags: ['type/hipchat_group'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/homepage',
    describeRoute({
      description: 'API to search for entries of type Home Page',
      operationId: 'search_homepage',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Home Page' entry type",
      tags: ['type/homepage'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/incident',
    describeRoute({
      description: 'API to search for entries of type Incident',
      operationId: 'search_incident',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Incident' entry type",
      tags: ['type/incident'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.incident.incidenttype': Type.Optional(Type.String()),
          'search.incident.cause': Type.Optional(Type.String()),
          'search.incident.state': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/jeopardy',
    describeRoute({
      description: 'API to search for entries of type Jeopardy',
      operationId: 'search_jeopardy',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Jeopardy' entry type",
      tags: ['type/jeopardy'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_jeopardy.question': Type.Optional(Type.String()),
          'search.db_jeopardy.answer': Type.Optional(Type.String()),
          'search.db_jeopardy.round': Type.Optional(Type.String()),
          'search.db_jeopardy.category': Type.Optional(Type.String()),
          'search.db_jeopardy.air_date': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/latlonimage',
    describeRoute({
      description: 'API to search for entries of type Lat-Lon Image',
      operationId: 'search_latlonimage',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Lat-Lon Image' entry type",
      tags: ['type/latlonimage'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/lidar_collection',
    describeRoute({
      description: 'API to search for entries of type LiDAR Collection',
      operationId: 'search_lidar_collection',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'LiDAR Collection' entry type",
      tags: ['type/lidar_collection'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/lidar_las',
    describeRoute({
      description: 'API to search for entries of type LAS Lidar Data',
      operationId: 'search_lidar_las',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'LAS Lidar Data' entry type",
      tags: ['type/lidar_las'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/lidar_lvis',
    describeRoute({
      description: 'API to search for entries of type LVIS Lidar Data',
      operationId: 'search_lidar_lvis',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'LVIS Lidar Data' entry type",
      tags: ['type/lidar_lvis'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/link',
    describeRoute({
      description: 'API to search for entries of type Link',
      operationId: 'search_link',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Link' entry type",
      tags: ['type/link'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/localfiles',
    describeRoute({
      description: 'API to search for entries of type Server Side Files',
      operationId: 'search_localfiles',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Server Side Files' entry type",
      tags: ['type/localfiles'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/locations',
    describeRoute({
      description: 'API to search for entries of type Locations',
      operationId: 'search_locations',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Locations' entry type",
      tags: ['type/locations'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_locations.name': Type.Optional(Type.String()),
          'search.db_locations.type': Type.Optional(Type.String()),
          'search.db_locations.location': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/map_googlemap',
    describeRoute({
      description: 'API to search for entries of type Google Map URL',
      operationId: 'search_map_googlemap',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Google Map URL' entry type",
      tags: ['type/map_googlemap'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/media_audiofile',
    describeRoute({
      description: 'API to search for entries of type Audio File',
      operationId: 'search_media_audiofile',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Audio File' entry type",
      tags: ['type/media_audiofile'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/media_imageloop',
    describeRoute({
      description: 'API to search for entries of type Image Loop',
      operationId: 'search_media_imageloop',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Image Loop' entry type",
      tags: ['type/media_imageloop'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/media_photoalbum',
    describeRoute({
      description: 'API to search for entries of type Photo Album',
      operationId: 'search_media_photoalbum',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Photo Album' entry type",
      tags: ['type/media_photoalbum'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/media_video_channel',
    describeRoute({
      description: 'API to search for entries of type Video Channel',
      operationId: 'search_media_video_channel',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Video Channel' entry type",
      tags: ['type/media_video_channel'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/media_video_quicktime',
    describeRoute({
      description: 'API to search for entries of type Quicktime Video',
      operationId: 'search_media_video_quicktime',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Quicktime Video' entry type",
      tags: ['type/media_video_quicktime'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/media_youtubevideo',
    describeRoute({
      description: 'API to search for entries of type YouTube Video',
      operationId: 'search_media_youtubevideo',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'YouTube Video' entry type",
      tags: ['type/media_youtubevideo'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/notes',
    describeRoute({
      description: 'API to search for entries of type Notes',
      operationId: 'search_notes',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Notes' entry type",
      tags: ['type/notes'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_notes.note': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/notes_jsonfile',
    describeRoute({
      description: 'API to search for entries of type Json File',
      operationId: 'search_notes_jsonfile',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Json File' entry type",
      tags: ['type/notes_jsonfile'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/notes_note',
    describeRoute({
      description: 'API to search for entries of type Note',
      operationId: 'search_notes_note',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Note' entry type",
      tags: ['type/notes_note'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/notes_notebook',
    describeRoute({
      description: 'API to search for entries of type Notebook',
      operationId: 'search_notes_notebook',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Notebook' entry type",
      tags: ['type/notes_notebook'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/nwsfeed',
    describeRoute({
      description: 'API to search for entries of type NWS Forecast Feed',
      operationId: 'search_nwsfeed',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'NWS Forecast Feed' entry type",
      tags: ['type/nwsfeed'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/opendaplink',
    describeRoute({
      description: 'API to search for entries of type OPeNDAP Link',
      operationId: 'search_opendaplink',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'OPeNDAP Link' entry type",
      tags: ['type/opendaplink'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/owl.class',
    describeRoute({
      description: 'API to search for entries of type OWL Class',
      operationId: 'search_owl.class',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'OWL Class' entry type",
      tags: ['type/owl.class'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/owl.ontology',
    describeRoute({
      description: 'API to search for entries of type OWL Ontology',
      operationId: 'search_owl.ontology',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'OWL Ontology' entry type",
      tags: ['type/owl.ontology'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/pasteitentry',
    describeRoute({
      description: 'API to search for entries of type Paste Text Entry',
      operationId: 'search_pasteitentry',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Paste Text Entry' entry type",
      tags: ['type/pasteitentry'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/point_text',
    describeRoute({
      description: 'API to search for entries of type Text Point Data',
      operationId: 'search_point_text',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Text Point Data' entry type",
      tags: ['type/point_text'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/police_stop_data',
    describeRoute({
      description: 'API to search for entries of type Police Stop Data',
      operationId: 'search_police_stop_data',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Police Stop Data' entry type",
      tags: ['type/police_stop_data'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_police_stop_data.race': Type.Optional(Type.String()),
          'search.db_police_stop_data.ethnicity': Type.Optional(Type.String()),
          'search.db_police_stop_data.sex': Type.Optional(Type.String()),
          'search.db_police_stop_data.minutes': Type.Optional(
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
          'search.db_police_stop_data.date': Type.Optional(Type.String()),
          'search.db_police_stop_data.address': Type.Optional(Type.String()),
          'search.db_police_stop_data.resident': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/poll',
    describeRoute({
      description: 'API to search for entries of type Poll',
      operationId: 'search_poll',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Poll' entry type",
      tags: ['type/poll'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/project_campaign',
    describeRoute({
      description: 'API to search for entries of type Campaign',
      operationId: 'search_project_campaign',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Campaign' entry type",
      tags: ['type/project_campaign'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/project_casestudy',
    describeRoute({
      description: 'API to search for entries of type Case Study',
      operationId: 'search_project_casestudy',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Case Study' entry type",
      tags: ['type/project_casestudy'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.project_casestudy.intended_use': Type.Optional(Type.String()),
          'search.project_casestudy.location': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/project_contribution',
    describeRoute({
      description: 'API to search for entries of type Research Contribution',
      operationId: 'search_project_contribution',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Research Contribution' entry type",
      tags: ['type/project_contribution'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/project_dataformat',
    describeRoute({
      description: 'API to search for entries of type Data Format',
      operationId: 'search_project_dataformat',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Data Format' entry type",
      tags: ['type/project_dataformat'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.project_dataformat.data_type': Type.Optional(Type.String()),
          'search.project_dataformat.field': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/project_dataset',
    describeRoute({
      description: 'API to search for entries of type Dataset',
      operationId: 'search_project_dataset',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Dataset' entry type",
      tags: ['type/project_dataset'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.project_dataset.dataset_id': Type.Optional(Type.String()),
          'search.project_dataset.data_type': Type.Optional(Type.String()),
          'search.project_dataset.data_level': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/project_deployment',
    describeRoute({
      description: 'API to search for entries of type Deployment',
      operationId: 'search_project_deployment',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Deployment' entry type",
      tags: ['type/project_deployment'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/project_experiment',
    describeRoute({
      description: 'API to search for entries of type Experiment',
      operationId: 'search_project_experiment',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Experiment' entry type",
      tags: ['type/project_experiment'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/project_fieldnote',
    describeRoute({
      description: 'API to search for entries of type Field Note',
      operationId: 'search_project_fieldnote',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Field Note' entry type",
      tags: ['type/project_fieldnote'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/project_gps_controlpoints',
    describeRoute({
      description: 'API to search for entries of type Control Points File',
      operationId: 'search_project_gps_controlpoints',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Control Points File' entry type",
      tags: ['type/project_gps_controlpoints'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/project_gps_raw',
    describeRoute({
      description: 'API to search for entries of type Raw GPS File',
      operationId: 'search_project_gps_raw',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Raw GPS File' entry type",
      tags: ['type/project_gps_raw'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/project_gps_rinex',
    describeRoute({
      description: 'API to search for entries of type RINEX File',
      operationId: 'search_project_gps_rinex',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'RINEX File' entry type",
      tags: ['type/project_gps_rinex'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/project_instrument',
    describeRoute({
      description: 'API to search for entries of type Instrument Data Collection',
      operationId: 'search_project_instrument',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Instrument Data Collection' entry type",
      tags: ['type/project_instrument'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/project_learning_resource',
    describeRoute({
      description: 'API to search for entries of type Teaching Resource',
      operationId: 'search_project_learning_resource',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Teaching Resource' entry type",
      tags: ['type/project_learning_resource'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.project_learning_resource.topic': Type.Optional(Type.String()),
          'search.project_learning_resource.grade_level': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/project_meeting',
    describeRoute({
      description: 'API to search for entries of type Meeting',
      operationId: 'search_project_meeting',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Meeting' entry type",
      tags: ['type/project_meeting'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.project_meeting.topic': Type.Optional(Type.String()),
          'search.project_meeting.location': Type.Optional(Type.String()),
          'search.project_meeting.participants': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/project_organization',
    describeRoute({
      description: 'API to search for entries of type Organization',
      operationId: 'search_project_organization',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Organization' entry type",
      tags: ['type/project_organization'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.project_organization.organization_type': Type.Optional(Type.String()),
          'search.project_organization.status': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/project_program',
    describeRoute({
      description: 'API to search for entries of type Program',
      operationId: 'search_project_program',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Program' entry type",
      tags: ['type/project_program'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/project_project',
    describeRoute({
      description: 'API to search for entries of type Project',
      operationId: 'search_project_project',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Project' entry type",
      tags: ['type/project_project'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/project_service',
    describeRoute({
      description: 'API to search for entries of type Data Access Service',
      operationId: 'search_project_service',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Data Access Service' entry type",
      tags: ['type/project_service'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.project_service.service_type': Type.Optional(Type.String()),
          'search.project_service.provider': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/project_site',
    describeRoute({
      description: 'API to search for entries of type Site',
      operationId: 'search_project_site',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Site' entry type",
      tags: ['type/project_site'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.project_site.short_name': Type.Optional(Type.String()),
          'search.project_site.site_type': Type.Optional(Type.String()),
          'search.project_site.status': Type.Optional(Type.String()),
          'search.project_site.network': Type.Optional(Type.String()),
          'search.project_site.country': Type.Optional(Type.String()),
          'search.project_site.state': Type.Optional(Type.String()),
          'search.project_site.county': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/project_softwarepackage',
    describeRoute({
      description: 'API to search for entries of type Software Tool',
      operationId: 'search_project_softwarepackage',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Software Tool' entry type",
      tags: ['type/project_softwarepackage'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.project_softwarepackage.software_use': Type.Optional(Type.String()),
          'search.project_softwarepackage.software_type': Type.Optional(Type.String()),
          'search.project_softwarepackage.domain': Type.Optional(Type.String()),
          'search.project_softwarepackage.platform': Type.Optional(Type.String()),
          'search.project_softwarepackage.license': Type.Optional(Type.String()),
          'search.project_softwarepackage.status': Type.Optional(Type.String()),
          'search.project_softwarepackage.capabilities': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/project_standard_name',
    describeRoute({
      description: 'API to search for entries of type Standard Parameter Name',
      operationId: 'search_project_standard_name',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Standard Parameter Name' entry type",
      tags: ['type/project_standard_name'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.project_standard_name.unit': Type.Optional(Type.String()),
          'search.project_standard_name.aliases': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/project_surveylocation',
    describeRoute({
      description: 'API to search for entries of type Survey Location',
      operationId: 'search_project_surveylocation',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Survey Location' entry type",
      tags: ['type/project_surveylocation'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/project_term',
    describeRoute({
      description: 'API to search for entries of type Vocabulary Term',
      operationId: 'search_project_term',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Vocabulary Term' entry type",
      tags: ['type/project_term'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.project_term.value': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/project_visit',
    describeRoute({
      description: 'API to search for entries of type Site Visit',
      operationId: 'search_project_visit',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Site Visit' entry type",
      tags: ['type/project_visit'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/project_vocabulary',
    describeRoute({
      description: 'API to search for entries of type Vocabulary',
      operationId: 'search_project_vocabulary',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Vocabulary' entry type",
      tags: ['type/project_vocabulary'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/property_sales',
    describeRoute({
      description: 'API to search for entries of type Property Sales',
      operationId: 'search_property_sales',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Property Sales' entry type",
      tags: ['type/property_sales'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_property_sales.property_address': Type.Optional(Type.String()),
          'search.db_property_sales.city': Type.Optional(Type.String()),
          'search.db_property_sales.zipcode': Type.Optional(Type.String()),
          'search.db_property_sales.sale_price': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_property_sales.sale_date': Type.Optional(Type.String()),
          'search.db_property_sales.seller': Type.Optional(Type.String()),
          'search.db_property_sales.buyer': Type.Optional(Type.String()),
          'search.db_property_sales.type': Type.Optional(Type.String()),
          'search.db_property_sales.building_description': Type.Optional(Type.String()),
          'search.db_property_sales.building_design': Type.Optional(Type.String()),
          'search.db_property_sales.subdivision': Type.Optional(Type.String()),
          'search.db_property_sales.location': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/propertydb',
    describeRoute({
      description: 'API to search for entries of type Property Database',
      operationId: 'search_propertydb',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Property Database' entry type",
      tags: ['type/propertydb'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_propertydb.property_id': Type.Optional(Type.String()),
          'search.db_propertydb.owner': Type.Optional(Type.String()),
          'search.db_propertydb.address': Type.Optional(Type.String()),
          'search.db_propertydb.city': Type.Optional(Type.String()),
          'search.db_propertydb.state': Type.Optional(Type.String()),
          'search.db_propertydb.value': Type.Optional(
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
          'search.db_propertydb.building_type': Type.Optional(Type.String()),
          'search.db_propertydb.house_size': Type.Optional(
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
          'search.db_propertydb.lot_sqft': Type.Optional(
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
          'search.db_propertydb.lot_acres': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_propertydb.price_sqft': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_propertydb.location': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/python_notebook',
    describeRoute({
      description: 'API to search for entries of type IPython Notebook file',
      operationId: 'search_python_notebook',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'IPython Notebook file' entry type",
      tags: ['type/python_notebook'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/slack_team',
    describeRoute({
      description: 'API to search for entries of type Slack Team',
      operationId: 'search_slack_team',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Slack Team' entry type",
      tags: ['type/slack_team'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/statusboard',
    describeRoute({
      description: 'API to search for entries of type Status Board',
      operationId: 'search_statusboard',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Status Board' entry type",
      tags: ['type/statusboard'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_statusboard.what': Type.Optional(Type.String()),
          'search.db_statusboard.status': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/sunrisesunset',
    describeRoute({
      description: 'API to search for entries of type Sunrise/Sunset Display',
      operationId: 'search_sunrisesunset',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Sunrise/Sunset Display' entry type",
      tags: ['type/sunrisesunset'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/tasks',
    describeRoute({
      description: 'API to search for entries of type Tasks',
      operationId: 'search_tasks',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Tasks' entry type",
      tags: ['type/tasks'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_tasks.title': Type.Optional(Type.String()),
          'search.db_tasks.priority': Type.Optional(Type.String()),
          'search.db_tasks.status': Type.Optional(Type.String()),
          'search.db_tasks.complete': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_tasks.assignedto': Type.Optional(Type.String()),
          'search.db_tasks.startdate': Type.Optional(Type.String()),
          'search.db_tasks.enddate': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/tmdbmovies',
    describeRoute({
      description: 'API to search for entries of type Tmdb Movies',
      operationId: 'search_tmdbmovies',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Tmdb Movies' entry type",
      tags: ['type/tmdbmovies'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_tmdbmovies.original_title': Type.Optional(Type.String()),
          'search.db_tmdbmovies.overview': Type.Optional(Type.String()),
          'search.db_tmdbmovies.budget': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_tmdbmovies.genres': Type.Optional(Type.String()),
          'search.db_tmdbmovies.homepage': Type.Optional(Type.String()),
          'search.db_tmdbmovies.movie_id': Type.Optional(Type.String()),
          'search.db_tmdbmovies.keywords': Type.Optional(Type.String()),
          'search.db_tmdbmovies.original_language': Type.Optional(Type.String()),
          'search.db_tmdbmovies.popularity': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_tmdbmovies.production_companies': Type.Optional(Type.String()),
          'search.db_tmdbmovies.production_countries': Type.Optional(Type.String()),
          'search.db_tmdbmovies.release_date': Type.Optional(Type.String()),
          'search.db_tmdbmovies.revenue': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_tmdbmovies.runtime': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_tmdbmovies.spoken_languages': Type.Optional(Type.String()),
          'search.db_tmdbmovies.status': Type.Optional(Type.String()),
          'search.db_tmdbmovies.tagline': Type.Optional(Type.String()),
          'search.db_tmdbmovies.title': Type.Optional(Type.String()),
          'search.db_tmdbmovies.vote_average': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_tmdbmovies.vote_count': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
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
    '/repository/search/type/todo',
    describeRoute({
      description: 'API to search for entries of type Todo',
      operationId: 'search_todo',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Todo' entry type",
      tags: ['type/todo'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_todo.checked': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'search.db_todo.title': Type.Optional(Type.String()),
          'search.db_todo.category': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/trip_event',
    describeRoute({
      description: 'API to search for entries of type Event',
      operationId: 'search_trip_event',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Event' entry type",
      tags: ['type/trip_event'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/trip_flight',
    describeRoute({
      description: 'API to search for entries of type Flight Leg',
      operationId: 'search_trip_flight',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Flight Leg' entry type",
      tags: ['type/trip_flight'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/trip_hotel',
    describeRoute({
      description: 'API to search for entries of type Lodging',
      operationId: 'search_trip_hotel',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Lodging' entry type",
      tags: ['type/trip_hotel'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/trip_report',
    describeRoute({
      description: 'API to search for entries of type Trip Report',
      operationId: 'search_trip_report',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Trip Report' entry type",
      tags: ['type/trip_report'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/trip_trip',
    describeRoute({
      description: 'API to search for entries of type Trip',
      operationId: 'search_trip_trip',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Trip' entry type",
      tags: ['type/trip_trip'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_awc_metar',
    describeRoute({
      description: 'API to search for entries of type AWC Weather Observations',
      operationId: 'search_type_awc_metar',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'AWC Weather Observations' entry type",
      tags: ['type/type_awc_metar'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.type_awc_metar.site_id': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_biz_stockseries',
    describeRoute({
      description: 'API to search for entries of type Stock Ticker Data',
      operationId: 'search_type_biz_stockseries',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Stock Ticker Data' entry type",
      tags: ['type/type_biz_stockseries'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_bls_series',
    describeRoute({
      description: 'API to search for entries of type BLS Series',
      operationId: 'search_type_bls_series',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'BLS Series' entry type",
      tags: ['type/type_bls_series'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.type_bls_series.survey_name': Type.Optional(Type.String()),
          'search.type_bls_series.measure_data_type': Type.Optional(Type.String()),
          'search.type_bls_series.industry': Type.Optional(Type.String()),
          'search.type_bls_series.sector': Type.Optional(Type.String()),
          'search.type_bls_series.area': Type.Optional(Type.String()),
          'search.type_bls_series.item': Type.Optional(Type.String()),
          'search.type_bls_series.seasonality': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_bls_survey',
    describeRoute({
      description: 'API to search for entries of type BLS Survey',
      operationId: 'search_type_bls_survey',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'BLS Survey' entry type",
      tags: ['type/type_bls_survey'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_census_acs',
    describeRoute({
      description: 'API to search for entries of type US Census ACS Data',
      operationId: 'search_type_census_acs',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'US Census ACS Data' entry type",
      tags: ['type/type_census_acs'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.type_census_acs.fields': Type.Optional(Type.String()),
          'search.type_census_acs.for_type': Type.Optional(Type.String()),
          'search.type_census_acs.in_type1': Type.Optional(Type.String()),
          'search.type_census_acs.in_type2': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_daymet',
    describeRoute({
      description: 'API to search for entries of type Daymet Daily Weather',
      operationId: 'search_type_daymet',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Daymet Daily Weather' entry type",
      tags: ['type/type_daymet'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_db_table',
    describeRoute({
      description: 'API to search for entries of type Database Table',
      operationId: 'search_type_db_table',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Database Table' entry type",
      tags: ['type/type_db_table'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_document_csv',
    describeRoute({
      description: 'API to search for entries of type CSV File',
      operationId: 'search_type_document_csv',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'CSV File' entry type",
      tags: ['type/type_document_csv'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_document_doc',
    describeRoute({
      description: 'API to search for entries of type Word File',
      operationId: 'search_type_document_doc',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Word File' entry type",
      tags: ['type/type_document_doc'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_document_html',
    describeRoute({
      description: 'API to search for entries of type HTML File',
      operationId: 'search_type_document_html',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'HTML File' entry type",
      tags: ['type/type_document_html'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_document_pdf',
    describeRoute({
      description: 'API to search for entries of type PDF File',
      operationId: 'search_type_document_pdf',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'PDF File' entry type",
      tags: ['type/type_document_pdf'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_document_ppt',
    describeRoute({
      description: 'API to search for entries of type Powerpoint File',
      operationId: 'search_type_document_ppt',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Powerpoint File' entry type",
      tags: ['type/type_document_ppt'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_document_xls',
    describeRoute({
      description: 'API to search for entries of type Excel File',
      operationId: 'search_type_document_xls',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Excel File' entry type",
      tags: ['type/type_document_xls'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_drilsdown_casestudy',
    describeRoute({
      description: 'API to search for entries of type Drilsdown Case Study',
      operationId: 'search_type_drilsdown_casestudy',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Drilsdown Case Study' entry type",
      tags: ['type/type_drilsdown_casestudy'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_edgar_filing',
    describeRoute({
      description: 'API to search for entries of type SEC EDGAR Filing',
      operationId: 'search_type_edgar_filing',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'SEC EDGAR Filing' entry type",
      tags: ['type/type_edgar_filing'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.type_edgar_filing.form_type': Type.Optional(Type.String()),
          'search.type_edgar_filing.company_name': Type.Optional(Type.String()),
          'search.type_edgar_filing.cik_number': Type.Optional(Type.String()),
          'search.type_edgar_filing.standard_industrial_classification': Type.Optional(
            Type.String(),
          ),
          'search.type_edgar_filing.irs_number': Type.Optional(Type.String()),
          'search.type_edgar_filing.state': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_eia_category',
    describeRoute({
      description: 'API to search for entries of type EIA Category',
      operationId: 'search_type_eia_category',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'EIA Category' entry type",
      tags: ['type/type_eia_category'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_eia_series',
    describeRoute({
      description: 'API to search for entries of type EIA Series',
      operationId: 'search_type_eia_series',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'EIA Series' entry type",
      tags: ['type/type_eia_series'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_esri_featureserver',
    describeRoute({
      description: 'API to search for entries of type ESRI Feature Server',
      operationId: 'search_type_esri_featureserver',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'ESRI Feature Server' entry type",
      tags: ['type/type_esri_featureserver'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_esri_geometryserver',
    describeRoute({
      description: 'API to search for entries of type ESRI Geometry Server',
      operationId: 'search_type_esri_geometryserver',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'ESRI Geometry Server' entry type",
      tags: ['type/type_esri_geometryserver'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_esri_gpserver',
    describeRoute({
      description: 'API to search for entries of type ESRI GP Server',
      operationId: 'search_type_esri_gpserver',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'ESRI GP Server' entry type",
      tags: ['type/type_esri_gpserver'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_esri_imageserver',
    describeRoute({
      description: 'API to search for entries of type ESRI Image Server',
      operationId: 'search_type_esri_imageserver',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'ESRI Image Server' entry type",
      tags: ['type/type_esri_imageserver'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_esri_layer',
    describeRoute({
      description: 'API to search for entries of type ESRI Layer',
      operationId: 'search_type_esri_layer',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'ESRI Layer' entry type",
      tags: ['type/type_esri_layer'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.type_esri_layer.layer_type': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_esri_mapserver',
    describeRoute({
      description: 'API to search for entries of type ESRI Map Server',
      operationId: 'search_type_esri_mapserver',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'ESRI Map Server' entry type",
      tags: ['type/type_esri_mapserver'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_esri_restfolder',
    describeRoute({
      description: 'API to search for entries of type ESRI Services Folder',
      operationId: 'search_type_esri_restfolder',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'ESRI Services Folder' entry type",
      tags: ['type/type_esri_restfolder'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_esri_restserver',
    describeRoute({
      description: 'API to search for entries of type ESRI Web Server',
      operationId: 'search_type_esri_restserver',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'ESRI Web Server' entry type",
      tags: ['type/type_esri_restserver'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_esri_restservice',
    describeRoute({
      description: 'API to search for entries of type ESRI Rest Service',
      operationId: 'search_type_esri_restservice',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'ESRI Rest Service' entry type",
      tags: ['type/type_esri_restservice'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_extremes',
    describeRoute({
      description: 'API to search for entries of type NOAA Extremes Data',
      operationId: 'search_type_extremes',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'NOAA Extremes Data' entry type",
      tags: ['type/type_extremes'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.type_extremes.region': Type.Optional(Type.String()),
          'search.type_extremes.variable': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_fred_category',
    describeRoute({
      description: 'API to search for entries of type FRED Category',
      operationId: 'search_type_fred_category',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'FRED Category' entry type",
      tags: ['type/type_fred_category'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_fred_series',
    describeRoute({
      description: 'API to search for entries of type FRED Series',
      operationId: 'search_type_fred_series',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'FRED Series' entry type",
      tags: ['type/type_fred_series'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_gtfs_agency',
    describeRoute({
      description: 'API to search for entries of type Transit Agency',
      operationId: 'search_type_gtfs_agency',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Transit Agency' entry type",
      tags: ['type/type_gtfs_agency'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_gtfs_route',
    describeRoute({
      description: 'API to search for entries of type Transit Route',
      operationId: 'search_type_gtfs_route',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Transit Route' entry type",
      tags: ['type/type_gtfs_route'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.type_gtfs_route.route_id': Type.Optional(Type.String()),
          'search.type_gtfs_route.stop_names': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_gtfs_routes',
    describeRoute({
      description: 'API to search for entries of type Transit Route Collection',
      operationId: 'search_type_gtfs_routes',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Transit Route Collection' entry type",
      tags: ['type/type_gtfs_routes'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_gtfs_stop',
    describeRoute({
      description: 'API to search for entries of type Transit Stop',
      operationId: 'search_type_gtfs_stop',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Transit Stop' entry type",
      tags: ['type/type_gtfs_stop'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.type_gtfs_stop.stop_id': Type.Optional(Type.String()),
          'search.type_gtfs_stop.stop_code': Type.Optional(Type.String()),
          'search.type_gtfs_stop.zone_id': Type.Optional(Type.String()),
          'search.type_gtfs_stop.location_type': Type.Optional(Type.String()),
          'search.type_gtfs_stop.wheelchair_boarding': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_gtfs_stops',
    describeRoute({
      description: 'API to search for entries of type Transit Stop Collection',
      operationId: 'search_type_gtfs_stops',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Transit Stop Collection' entry type",
      tags: ['type/type_gtfs_stops'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_gtfs_trip',
    describeRoute({
      description: 'API to search for entries of type Transit Trip',
      operationId: 'search_type_gtfs_trip',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Transit Trip' entry type",
      tags: ['type/type_gtfs_trip'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.type_gtfs_trip.trip_id': Type.Optional(Type.String()),
          'search.type_gtfs_trip.stop_ids': Type.Optional(Type.String()),
          'search.type_gtfs_trip.wheelchair_accessible': Type.Optional(Type.String()),
          'search.type_gtfs_trip.bikes_allowed': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_hazarddata',
    describeRoute({
      description: 'API to search for entries of type Hazard Data',
      operationId: 'search_type_hazarddata',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Hazard Data' entry type",
      tags: ['type/type_hazarddata'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.type_hazarddata.source': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_hydro_colorado',
    describeRoute({
      description: 'API to search for entries of type Colorado DNR Stream Gage',
      operationId: 'search_type_hydro_colorado',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Colorado DNR Stream Gage' entry type",
      tags: ['type/type_hydro_colorado'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.type_hydro_colorado.site_id': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_idv_bundle',
    describeRoute({
      description: 'API to search for entries of type IDV Bundle',
      operationId: 'search_type_idv_bundle',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'IDV Bundle' entry type",
      tags: ['type/type_idv_bundle'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_image',
    describeRoute({
      description: 'API to search for entries of type Image',
      operationId: 'search_type_image',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Image' entry type",
      tags: ['type/type_image'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_image_airport',
    describeRoute({
      description: 'API to search for entries of type Airport Image',
      operationId: 'search_type_image_airport',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Airport Image' entry type",
      tags: ['type/type_image_airport'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_image_webcam',
    describeRoute({
      description: 'API to search for entries of type Webcam',
      operationId: 'search_type_image_webcam',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Webcam' entry type",
      tags: ['type/type_image_webcam'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_mb',
    describeRoute({
      description: 'API to search for entries of type MB Bathymetry',
      operationId: 'search_type_mb',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'MB Bathymetry' entry type",
      tags: ['type/type_mb'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_mb_collection',
    describeRoute({
      description: 'API to search for entries of type Bathymetry Collection',
      operationId: 'search_type_mb_collection',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Bathymetry Collection' entry type",
      tags: ['type/type_mb_collection'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_mb_point_basic',
    describeRoute({
      description: 'API to search for entries of type Basic MB point file',
      operationId: 'search_type_mb_point_basic',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Basic MB point file' entry type",
      tags: ['type/type_mb_point_basic'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_metameta_dictionary',
    describeRoute({
      description: 'API to search for entries of type Metadata Dictionary',
      operationId: 'search_type_metameta_dictionary',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Metadata Dictionary' entry type",
      tags: ['type/type_metameta_dictionary'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.type_metameta_dictionary.field_index': Type.Optional(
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
          'search.type_metameta_dictionary.dictionary_type': Type.Optional(Type.String()),
          'search.type_metameta_dictionary.short_name': Type.Optional(Type.String()),
          'search.type_metameta_dictionary.super_type': Type.Optional(Type.String()),
          'search.type_metameta_dictionary.isgroup': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'search.type_metameta_dictionary.handler_class': Type.Optional(Type.String()),
          'search.type_metameta_dictionary.properties': Type.Optional(Type.String()),
          'search.type_metameta_dictionary.wiki_text': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_metameta_field',
    describeRoute({
      description: 'API to search for entries of type Metadata Field',
      operationId: 'search_type_metameta_field',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Metadata Field' entry type",
      tags: ['type/type_metameta_field'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.type_metameta_field.field_index': Type.Optional(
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
          'search.type_metameta_field.field_id': Type.Optional(Type.String()),
          'search.type_metameta_field.datatype': Type.Optional(Type.String()),
          'search.type_metameta_field.enumeration_values': Type.Optional(Type.String()),
          'search.type_metameta_field.properties': Type.Optional(Type.String()),
          'search.type_metameta_field.database_column_size': Type.Optional(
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
          'search.type_metameta_field.missing': Type.Optional(Type.String()),
          'search.type_metameta_field.unit': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_nasaames',
    describeRoute({
      description: 'API to search for entries of type NASA AMES File',
      operationId: 'search_type_nasaames',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'NASA AMES File' entry type",
      tags: ['type/type_nasaames'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_ncss',
    describeRoute({
      description: 'API to search for entries of type NetCDF Point Subset',
      operationId: 'search_type_ncss',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'NetCDF Point Subset' entry type",
      tags: ['type/type_ncss'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_nitf',
    describeRoute({
      description: 'API to search for entries of type NITF File',
      operationId: 'search_type_nitf',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'NITF File' entry type",
      tags: ['type/type_nitf'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_point_ameriflux_level2',
    describeRoute({
      description: 'API to search for entries of type Ameriflux Level 2 CSV File',
      operationId: 'search_type_point_ameriflux_level2',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Ameriflux Level 2 CSV File' entry type",
      tags: ['type/type_point_ameriflux_level2'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.type_point_ameriflux_level2.site_id': Type.Optional(Type.String()),
          'search.type_point_ameriflux_level2.contact': Type.Optional(Type.String()),
          'search.type_point_ameriflux_level2.ecosystem_type': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_point_amrc_final',
    describeRoute({
      description: 'API to search for entries of type AMRC Final QC Data',
      operationId: 'search_type_point_amrc_final',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'AMRC Final QC Data' entry type",
      tags: ['type/type_point_amrc_final'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.type_point_amrc_final.site_id': Type.Optional(Type.String()),
          'search.type_point_amrc_final.site_name': Type.Optional(Type.String()),
          'search.type_point_amrc_final.argos_id': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_point_amrc_freewave',
    describeRoute({
      description: 'API to search for entries of type AMRC Freewave  Data',
      operationId: 'search_type_point_amrc_freewave',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'AMRC Freewave  Data' entry type",
      tags: ['type/type_point_amrc_freewave'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.type_point_amrc_freewave.station_name': Type.Optional(Type.String()),
          'search.type_point_amrc_freewave.format': Type.Optional(Type.String()),
          'search.type_point_amrc_freewave.datalogger_model': Type.Optional(Type.String()),
          'search.type_point_amrc_freewave.datalogger_serial': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_point_czo',
    describeRoute({
      description: 'API to search for entries of type CZO Display File Format',
      operationId: 'search_type_point_czo',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'CZO Display File Format' entry type",
      tags: ['type/type_point_czo'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_point_gcnet',
    describeRoute({
      description: 'API to search for entries of type GC-Net Point Data',
      operationId: 'search_type_point_gcnet',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'GC-Net Point Data' entry type",
      tags: ['type/type_point_gcnet'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_point_geomag_iaga2002',
    describeRoute({
      description: 'API to search for entries of type IAGA 2002 Geomagnetism Data',
      operationId: 'search_type_point_geomag_iaga2002',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'IAGA 2002 Geomagnetism Data' entry type",
      tags: ['type/type_point_geomag_iaga2002'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.type_point_geomag_iaga2002.iaga_code': Type.Optional(Type.String()),
          'search.type_point_geomag_iaga2002.station_name': Type.Optional(Type.String()),
          'search.type_point_geomag_iaga2002.source_of_data': Type.Optional(Type.String()),
          'search.type_point_geomag_iaga2002.digital_sampling': Type.Optional(Type.String()),
          'search.type_point_geomag_iaga2002.data_interval': Type.Optional(Type.String()),
          'search.type_point_geomag_iaga2002.data_type': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_point_hydro_waterml',
    describeRoute({
      description: 'API to search for entries of type WaterML',
      operationId: 'search_type_point_hydro_waterml',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'WaterML' entry type",
      tags: ['type/type_point_hydro_waterml'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.type_point_hydro_waterml.site_code': Type.Optional(Type.String()),
          'search.type_point_hydro_waterml.site_name': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_point_icebridge_atm_icessn',
    describeRoute({
      description: 'API to search for entries of type ATM Ice SSN Data',
      operationId: 'search_type_point_icebridge_atm_icessn',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'ATM Ice SSN Data' entry type",
      tags: ['type/type_point_icebridge_atm_icessn'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_point_icebridge_atm_qfit',
    describeRoute({
      description: 'API to search for entries of type ATM QFIT Data',
      operationId: 'search_type_point_icebridge_atm_qfit',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'ATM QFIT Data' entry type",
      tags: ['type/type_point_icebridge_atm_qfit'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_point_icebridge_mccords_irmcr2',
    describeRoute({
      description: 'API to search for entries of type McCords Irmcr2 Data',
      operationId: 'search_type_point_icebridge_mccords_irmcr2',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'McCords Irmcr2 Data' entry type",
      tags: ['type/type_point_icebridge_mccords_irmcr2'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_point_icebridge_mccords_irmcr3',
    describeRoute({
      description: 'API to search for entries of type McCords Irmcr3 Data',
      operationId: 'search_type_point_icebridge_mccords_irmcr3',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'McCords Irmcr3 Data' entry type",
      tags: ['type/type_point_icebridge_mccords_irmcr3'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_point_icebridge_paris',
    describeRoute({
      description: 'API to search for entries of type Paris Data',
      operationId: 'search_type_point_icebridge_paris',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Paris Data' entry type",
      tags: ['type/type_point_icebridge_paris'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_point_idv',
    describeRoute({
      description: 'API to search for entries of type IDV Point File',
      operationId: 'search_type_point_idv',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'IDV Point File' entry type",
      tags: ['type/type_point_idv'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_point_inline',
    describeRoute({
      description: 'API to search for entries of type Inline Point File',
      operationId: 'search_type_point_inline',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Inline Point File' entry type",
      tags: ['type/type_point_inline'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_point_ncdc_climate',
    describeRoute({
      description: 'API to search for entries of type NC  DC Climate Data',
      operationId: 'search_type_point_ncdc_climate',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'NC  DC Climate Data' entry type",
      tags: ['type/type_point_ncdc_climate'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_point_netcdf',
    describeRoute({
      description: 'API to search for entries of type NetCDF Point File',
      operationId: 'search_type_point_netcdf',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'NetCDF Point File' entry type",
      tags: ['type/type_point_netcdf'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_point_noaa_carbon',
    describeRoute({
      description: 'API to search for entries of type NOAA Carbon Measurements',
      operationId: 'search_type_point_noaa_carbon',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'NOAA Carbon Measurements' entry type",
      tags: ['type/type_point_noaa_carbon'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.type_point_noaa_carbon.site_id': Type.Optional(Type.String()),
          'search.type_point_noaa_carbon.parameter': Type.Optional(Type.String()),
          'search.type_point_noaa_carbon.project': Type.Optional(Type.String()),
          'search.type_point_noaa_carbon.lab_id_number': Type.Optional(Type.String()),
          'search.type_point_noaa_carbon.measurement_group': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_point_noaa_flask_event',
    describeRoute({
      description: 'API to search for entries of type NOAA Flask Event Measurements',
      operationId: 'search_type_point_noaa_flask_event',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'NOAA Flask Event Measurements' entry type",
      tags: ['type/type_point_noaa_flask_event'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.type_point_noaa_flask_event.site_id': Type.Optional(Type.String()),
          'search.type_point_noaa_flask_event.parameter': Type.Optional(Type.String()),
          'search.type_point_noaa_flask_event.project': Type.Optional(Type.String()),
          'search.type_point_noaa_flask_event.lab_id_number': Type.Optional(Type.String()),
          'search.type_point_noaa_flask_event.measurement_group': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_point_noaa_flask_month',
    describeRoute({
      description: 'API to search for entries of type NOAA Flask Month Measurements',
      operationId: 'search_type_point_noaa_flask_month',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'NOAA Flask Month Measurements' entry type",
      tags: ['type/type_point_noaa_flask_month'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.type_point_noaa_flask_month.site_id': Type.Optional(Type.String()),
          'search.type_point_noaa_flask_month.parameter': Type.Optional(Type.String()),
          'search.type_point_noaa_flask_month.project': Type.Optional(Type.String()),
          'search.type_point_noaa_flask_month.lab_id_number': Type.Optional(Type.String()),
          'search.type_point_noaa_flask_month.measurement_group': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_point_noaa_madis',
    describeRoute({
      description: 'API to search for entries of type NOAA MADIS Point Data',
      operationId: 'search_type_point_noaa_madis',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'NOAA MADIS Point Data' entry type",
      tags: ['type/type_point_noaa_madis'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_point_noaa_tower',
    describeRoute({
      description: 'API to search for entries of type NOAA Tower Network',
      operationId: 'search_type_point_noaa_tower',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'NOAA Tower Network' entry type",
      tags: ['type/type_point_noaa_tower'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.type_point_noaa_tower.site_id': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_point_ocean_cnv',
    describeRoute({
      description: 'API to search for entries of type SeaBird CNV Data',
      operationId: 'search_type_point_ocean_cnv',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'SeaBird CNV Data' entry type",
      tags: ['type/type_point_ocean_cnv'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_point_ocean_csv_sado_TTS',
    describeRoute({
      description: 'API to search for entries of type SADO TTS Data',
      operationId: 'search_type_point_ocean_csv_sado_TTS',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'SADO TTS Data' entry type",
      tags: ['type/type_point_ocean_csv_sado_TTS'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_point_ocean_csv_sado_meteo',
    describeRoute({
      description: 'API to search for entries of type SADO Meteo Data',
      operationId: 'search_type_point_ocean_csv_sado_meteo',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'SADO Meteo Data' entry type",
      tags: ['type/type_point_ocean_csv_sado_meteo'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_point_ocean_csv_sado_position',
    describeRoute({
      description: 'API to search for entries of type SADO Position Data',
      operationId: 'search_type_point_ocean_csv_sado_position',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'SADO Position Data' entry type",
      tags: ['type/type_point_ocean_csv_sado_position'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_point_ocean_netcdf_glider',
    describeRoute({
      description: 'API to search for entries of type NetCDF Glider Data',
      operationId: 'search_type_point_ocean_netcdf_glider',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'NetCDF Glider Data' entry type",
      tags: ['type/type_point_ocean_netcdf_glider'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.type_point_ocean_netcdf_track.platform': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_point_ocean_netcdf_track',
    describeRoute({
      description: 'API to search for entries of type NetCDF Track Data',
      operationId: 'search_type_point_ocean_netcdf_track',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'NetCDF Track Data' entry type",
      tags: ['type/type_point_ocean_netcdf_track'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.type_point_ocean_netcdf_track.platform': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_point_ocean_ooi_dmgx',
    describeRoute({
      description: 'API to search for entries of type OOI Data',
      operationId: 'search_type_point_ocean_ooi_dmgx',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'OOI Data' entry type",
      tags: ['type/type_point_ocean_ooi_dmgx'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_point_openaq',
    describeRoute({
      description: 'API to search for entries of type Open AQ Air Quality',
      operationId: 'search_type_point_openaq',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Open AQ Air Quality' entry type",
      tags: ['type/type_point_openaq'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.type_point_openaq.location': Type.Optional(Type.String()),
          'search.type_point_openaq.country': Type.Optional(Type.String()),
          'search.type_point_openaq.city': Type.Optional(Type.String()),
          'search.type_point_openaq.hours_offset': Type.Optional(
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
    '/repository/search/type/type_point_pbo_position_time_series',
    describeRoute({
      description: 'API to search for entries of type PBO Position Time Series',
      operationId: 'search_type_point_pbo_position_time_series',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'PBO Position Time Series' entry type",
      tags: ['type/type_point_pbo_position_time_series'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.type_point_pbo_position_time_series.four_char_id': Type.Optional(Type.String()),
          'search.type_point_pbo_position_time_series.station_name': Type.Optional(Type.String()),
          'search.type_point_pbo_position_time_series.reference_frame': Type.Optional(
            Type.String(),
          ),
          'search.type_point_pbo_position_time_series.format_version': Type.Optional(Type.String()),
          'search.type_point_pbo_position_time_series.processing_center': Type.Optional(
            Type.String(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_point_simple_records',
    describeRoute({
      description: 'API to search for entries of type Simple Records',
      operationId: 'search_type_point_simple_records',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Simple Records' entry type",
      tags: ['type/type_point_simple_records'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_point_snotel',
    describeRoute({
      description: 'API to search for entries of type SNOTEL Snow Data',
      operationId: 'search_type_point_snotel',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'SNOTEL Snow Data' entry type",
      tags: ['type/type_point_snotel'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.type_point_snotel.site_id': Type.Optional(Type.String()),
          'search.type_point_snotel.site_number': Type.Optional(Type.String()),
          'search.type_point_snotel.state': Type.Optional(Type.String()),
          'search.type_point_snotel.network': Type.Optional(Type.String()),
          'search.type_point_snotel.huc_name': Type.Optional(Type.String()),
          'search.type_point_snotel.huc_id': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_point_text',
    describeRoute({
      description: 'API to search for entries of type Record Text File',
      operationId: 'search_type_point_text',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Record Text File' entry type",
      tags: ['type/type_point_text'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_point_wsbb_ggp',
    describeRoute({
      description: 'API to search for entries of type Global Geodynamics GGP Format',
      operationId: 'search_type_point_wsbb_ggp',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Global Geodynamics GGP Format' entry type",
      tags: ['type/type_point_wsbb_ggp'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.type_point_wsbb_ggp.station': Type.Optional(Type.String()),
          'search.type_point_wsbb_ggp.instrument': Type.Optional(Type.String()),
          'search.type_point_wsbb_ggp.author': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_psd_monthly_climate_index',
    describeRoute({
      description: 'API to search for entries of type NOAA-ESRL-PSD Monthly Climate Index',
      operationId: 'search_type_psd_monthly_climate_index',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'NOAA-ESRL-PSD Monthly Climate Index' entry type",
      tags: ['type/type_psd_monthly_climate_index'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.type_psd_monthly_climate_index.units': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/type_quandl_series',
    describeRoute({
      description: 'API to search for entries of type QUANDL Series',
      operationId: 'search_type_quandl_series',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'QUANDL Series' entry type",
      tags: ['type/type_quandl_series'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_service_group',
    describeRoute({
      description: 'API to search for entries of type Service Group',
      operationId: 'search_type_service_group',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Service Group' entry type",
      tags: ['type/type_service_group'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_service_link',
    describeRoute({
      description: 'API to search for entries of type Service Link',
      operationId: 'search_type_service_link',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Service Link' entry type",
      tags: ['type/type_service_link'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_socrata_series',
    describeRoute({
      description: 'API to search for entries of type SOCRATA Series',
      operationId: 'search_type_socrata_series',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'SOCRATA Series' entry type",
      tags: ['type/type_socrata_series'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_sounding_cod',
    describeRoute({
      description: 'API to search for entries of type COD Sounding',
      operationId: 'search_type_sounding_cod',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'COD Sounding' entry type",
      tags: ['type/type_sounding_cod'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_sounding_frd',
    describeRoute({
      description: 'API to search for entries of type FRD Sounding',
      operationId: 'search_type_sounding_frd',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'FRD Sounding' entry type",
      tags: ['type/type_sounding_frd'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_sounding_gsd',
    describeRoute({
      description: 'API to search for entries of type GSD Sounding',
      operationId: 'search_type_sounding_gsd',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'GSD Sounding' entry type",
      tags: ['type/type_sounding_gsd'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_sounding_wyoming',
    describeRoute({
      description: 'API to search for entries of type UW Sounding',
      operationId: 'search_type_sounding_wyoming',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'UW Sounding' entry type",
      tags: ['type/type_sounding_wyoming'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_tmy',
    describeRoute({
      description: 'API to search for entries of type NREL TMY Data',
      operationId: 'search_type_tmy',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'NREL TMY Data' entry type",
      tags: ['type/type_tmy'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_tweet',
    describeRoute({
      description: 'API to search for entries of type Tweet',
      operationId: 'search_type_tweet',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Tweet' entry type",
      tags: ['type/type_tweet'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_usgs_gauge',
    describeRoute({
      description: 'API to search for entries of type USGS Stream Gauge',
      operationId: 'search_type_usgs_gauge',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'USGS Stream Gauge' entry type",
      tags: ['type/type_usgs_gauge'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_virtual',
    describeRoute({
      description: 'API to search for entries of type Virtual Group',
      operationId: 'search_type_virtual',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Virtual Group' entry type",
      tags: ['type/type_virtual'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_wms_capabilities',
    describeRoute({
      description: 'API to search for entries of type WMS Capabilities',
      operationId: 'search_type_wms_capabilities',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'WMS Capabilities' entry type",
      tags: ['type/type_wms_capabilities'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/type_wms_layer',
    describeRoute({
      description: 'API to search for entries of type WMS Layer',
      operationId: 'search_type_wms_layer',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'WMS Layer' entry type",
      tags: ['type/type_wms_layer'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/ufo_sightings',
    describeRoute({
      description: 'API to search for entries of type Ufo Sightings',
      operationId: 'search_ufo_sightings',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Ufo Sightings' entry type",
      tags: ['type/ufo_sightings'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_ufo_sightings.datetime': Type.Optional(Type.String()),
          'search.db_ufo_sightings.city': Type.Optional(Type.String()),
          'search.db_ufo_sightings.state': Type.Optional(Type.String()),
          'search.db_ufo_sightings.country': Type.Optional(Type.String()),
          'search.db_ufo_sightings.shape': Type.Optional(Type.String()),
          'search.db_ufo_sightings.duration_seconds': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_ufo_sightings.duration_hours_min': Type.Optional(Type.String()),
          'search.db_ufo_sightings.comments': Type.Optional(Type.String()),
          'search.db_ufo_sightings.date_posted': Type.Optional(Type.String()),
          'search.db_ufo_sightings.latitude': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'search.db_ufo_sightings.longitude': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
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
    '/repository/search/type/us_places',
    describeRoute({
      description: 'API to search for entries of type US Places',
      operationId: 'search_us_places',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'US Places' entry type",
      tags: ['type/us_places'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_us_places.feature_name': Type.Optional(Type.String()),
          'search.db_us_places.feature_class': Type.Optional(Type.String()),
          'search.db_us_places.state_alpha': Type.Optional(Type.String()),
          'search.db_us_places.county_name': Type.Optional(Type.String()),
          'search.db_us_places.location': Type.Optional(Type.String()),
          'search.db_us_places.elev_in_ft': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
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
    '/repository/search/type/vote_yesno',
    describeRoute({
      description: 'API to search for entries of type Simple Yes-No Vote',
      operationId: 'search_vote_yesno',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Simple Yes-No Vote' entry type",
      tags: ['type/vote_yesno'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.db_vote_yesno.vote': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/repository/search/type/weblog',
    describeRoute({
      description: 'API to search for entries of type Weblog',
      operationId: 'search_weblog',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Weblog' entry type",
      tags: ['type/weblog'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
    '/repository/search/type/wikipage',
    describeRoute({
      description: 'API to search for entries of type Wiki Page',
      operationId: 'search_wikipage',
      responses: { '200': { description: 'No response was specified' } },
      summary: "Search API for 'Wiki Page' entry type",
      tags: ['type/wikipage'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          fromdate: Type.Optional(Type.String({ format: 'date-time' })),
          todate: Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'createdate.to': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.from': Type.Optional(Type.String({ format: 'date-time' })),
          'changedate.to': Type.Optional(Type.String({ format: 'date-time' })),
          group: Type.Optional(Type.String()),
          filesuffix: Type.Optional(Type.String()),
          maxlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minlatitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxlongitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max: Type.Optional(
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
          skip: Type.Optional(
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
          'search.wikipage.wikitext': Type.Optional(Type.String()),
          'search.wikipage.category': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
