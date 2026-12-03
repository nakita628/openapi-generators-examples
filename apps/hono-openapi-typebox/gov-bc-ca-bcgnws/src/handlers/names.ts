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

export const namesHandler = new Hono()
  .get(
    '/names/changes',
    describeRoute({
      description:
        'Search for information about geographical names which have changed most recently within a specified time window.  Changes may include status cupdates and metadata corrections.',
      responses: {
        '200': { description: 'A list of names matching the search criteria' },
        '400': { description: 'A required parameter is missing or invalid' },
      },
      summary: 'Search for names with metadata changes in a given period',
      tags: ['search', 'name'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          outputFormat: Type.Optional(
            Type.Union(
              [Type.Literal('json'), Type.Literal('xml'), Type.Literal('kml'), Type.Literal('csv')],
              { default: 'json' },
            ),
          ),
          fromDate: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          toDate: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          featureClass: Type.Optional(Type.String({ default: '*' })),
          featureCategory: Type.Optional(Type.String({ default: '*' })),
          featureType: Type.Optional(Type.String({ default: '*' })),
          sortBy: Type.Optional(
            Type.Union(
              [Type.Literal('name'), Type.Literal('featureType'), Type.Literal('decisionDate')],
              { default: 'name' },
            ),
          ),
          outputSRS: Type.Optional(
            Type.Union(
              [
                Type.Literal(4326),
                Type.Literal(4269),
                Type.Literal(3005),
                Type.Literal(3857),
                Type.Literal(26907),
                Type.Literal(26908),
                Type.Literal(26909),
                Type.Literal(26910),
                Type.Literal(26911),
              ],
              { default: 4326 },
            ),
          ),
          embed: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
          outputStyle: Type.Optional(
            Type.Union([Type.Literal('summary'), Type.Literal('detail')], { default: 'summary' }),
          ),
          itemsPerPage: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          startIndex: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
    '/names/decisions/recent',
    describeRoute({
      description:
        "Search for information about geographical names affected by naming 'decisions' made by the BC Geographical Names Office (naming authority) within the last X days.",
      responses: {
        '200': { description: 'A list of names matching the search criteria' },
        '400': { description: 'A required parameter is missing or invalid' },
      },
      summary: 'Search for names affected by recent naming decision',
      tags: ['search', 'name'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          outputFormat: Type.Optional(
            Type.Union(
              [Type.Literal('json'), Type.Literal('xml'), Type.Literal('kml'), Type.Literal('csv')],
              { default: 'json' },
            ),
          ),
          days: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          featureClass: Type.Optional(Type.String({ default: '*' })),
          featureCategory: Type.Optional(Type.String({ default: '*' })),
          featureType: Type.Optional(Type.String({ default: '*' })),
          sortBy: Type.Optional(
            Type.Union(
              [Type.Literal('name'), Type.Literal('featureType'), Type.Literal('decisionDate')],
              { default: 'name' },
            ),
          ),
          outputSRS: Type.Optional(
            Type.Union(
              [
                Type.Literal(4326),
                Type.Literal(4269),
                Type.Literal(3005),
                Type.Literal(3857),
                Type.Literal(26907),
                Type.Literal(26908),
                Type.Literal(26909),
                Type.Literal(26910),
                Type.Literal(26911),
              ],
              { default: 4326 },
            ),
          ),
          embed: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
          outputStyle: Type.Optional(
            Type.Union([Type.Literal('summary'), Type.Literal('detail')], { default: 'summary' }),
          ),
          itemsPerPage: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          startIndex: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
    '/names/decisions/year',
    describeRoute({
      description:
        "Search for information about geographical names affected by naming 'decisions' made by the BC Geographical Names Office (naming authority) in a given year.",
      responses: {
        '200': { description: 'A list of names matching the search criteria' },
        '400': { description: 'A required parameter is missing or invalid' },
      },
      summary: 'Search for names affected by naming decisions in a given year',
      tags: ['search', 'name'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          outputFormat: Type.Optional(
            Type.Union(
              [Type.Literal('json'), Type.Literal('xml'), Type.Literal('kml'), Type.Literal('csv')],
              { default: 'json' },
            ),
          ),
          year: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          featureClass: Type.Optional(Type.String({ default: '*' })),
          featureCategory: Type.Optional(Type.String({ default: '*' })),
          featureType: Type.Optional(Type.String({ default: '*' })),
          sortBy: Type.Optional(
            Type.Union(
              [Type.Literal('name'), Type.Literal('featureType'), Type.Literal('decisionDate')],
              { default: 'name' },
            ),
          ),
          outputSRS: Type.Optional(
            Type.Union(
              [
                Type.Literal(4326),
                Type.Literal(4269),
                Type.Literal(3005),
                Type.Literal(3857),
                Type.Literal(26907),
                Type.Literal(26908),
                Type.Literal(26909),
                Type.Literal(26910),
                Type.Literal(26911),
              ],
              { default: 4326 },
            ),
          ),
          embed: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
          outputStyle: Type.Optional(
            Type.Union([Type.Literal('summary'), Type.Literal('detail')], { default: 'summary' }),
          ),
          itemsPerPage: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          startIndex: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
    '/names/inside',
    describeRoute({
      description:
        'Search for information about geographical names that correspond to features within a geographic bounding box.  Various options and filter parameters are available to refine the search.',
      responses: {
        '200': { description: 'A list of names matching the search criteria' },
        '400': { description: 'A required parameter is missing or invalid' },
      },
      summary: 'Search in a geographic area',
      tags: ['search', 'name'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          outputFormat: Type.Optional(
            Type.Union(
              [Type.Literal('json'), Type.Literal('xml'), Type.Literal('kml'), Type.Literal('csv')],
              { default: 'json' },
            ),
          ),
          bbox: Type.String(),
          featureClass: Type.Optional(Type.String({ default: '*' })),
          featureCategory: Type.Optional(Type.String({ default: '*' })),
          featureType: Type.Optional(Type.String({ default: '*' })),
          sortBy: Type.Optional(
            Type.Union(
              [Type.Literal('name'), Type.Literal('featureType'), Type.Literal('decisionDate')],
              { default: 'name' },
            ),
          ),
          outputSRS: Type.Optional(
            Type.Union(
              [
                Type.Literal(4326),
                Type.Literal(4269),
                Type.Literal(3005),
                Type.Literal(3857),
                Type.Literal(26907),
                Type.Literal(26908),
                Type.Literal(26909),
                Type.Literal(26910),
                Type.Literal(26911),
              ],
              { default: 4326 },
            ),
          ),
          embed: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
          outputStyle: Type.Optional(
            Type.Union([Type.Literal('summary'), Type.Literal('detail')], { default: 'summary' }),
          ),
          itemsPerPage: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          startIndex: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
    '/names/near',
    describeRoute({
      description:
        'Search for information about geographical names that correspond to features within a geographic area defined by a centre point and a radius.  Various options and filter parameters are available to refine the search.',
      responses: {
        '200': { description: 'A list of names matching the search criteria' },
        '400': { description: 'A required parameter is missing or invalid' },
      },
      summary: 'Search near to a geographic point',
      tags: ['search', 'name'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          outputFormat: Type.Optional(
            Type.Union(
              [Type.Literal('json'), Type.Literal('xml'), Type.Literal('kml'), Type.Literal('csv')],
              { default: 'json' },
            ),
          ),
          featurePoint: Type.String(),
          distance: Type.String(),
          featureClass: Type.Optional(Type.String({ default: '*' })),
          featureCategory: Type.Optional(Type.String({ default: '*' })),
          featureType: Type.Optional(Type.String({ default: '*' })),
          sortBy: Type.Optional(
            Type.Union(
              [Type.Literal('name'), Type.Literal('featureType'), Type.Literal('decisionDate')],
              { default: 'name' },
            ),
          ),
          outputSRS: Type.Optional(
            Type.Union(
              [
                Type.Literal(4326),
                Type.Literal(4269),
                Type.Literal(3005),
                Type.Literal(3857),
                Type.Literal(26907),
                Type.Literal(26908),
                Type.Literal(26909),
                Type.Literal(26910),
                Type.Literal(26911),
              ],
              { default: 4326 },
            ),
          ),
          embed: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
          outputStyle: Type.Optional(
            Type.Union([Type.Literal('summary'), Type.Literal('detail')], { default: 'summary' }),
          ),
          itemsPerPage: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          startIndex: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
    '/names/notOfficial/search',
    describeRoute({
      description:
        'Search for information about unofficial geographical names by the text of the name itself.  Various options and filter parameters are available to refine the search.',
      responses: {
        '200': { description: 'A list of names matching the search criteria' },
        '400': { description: 'A required parameter is missing or invalid' },
      },
      summary: 'Search by name, limit to unofficial names only',
      tags: ['search', 'name'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          outputFormat: Type.Optional(
            Type.Union(
              [Type.Literal('json'), Type.Literal('xml'), Type.Literal('kml'), Type.Literal('csv')],
              { default: 'json' },
            ),
          ),
          name: Type.String(),
          exactSpelling: Type.Optional(
            Type.Union([Type.Literal(0), Type.Literal(1)], { default: 0 }),
          ),
          featureClass: Type.Optional(Type.String({ default: '*' })),
          featureCategory: Type.Optional(Type.String({ default: '*' })),
          featureType: Type.Optional(Type.String({ default: '*' })),
          sortBy: Type.Optional(
            Type.Union(
              [
                Type.Literal('relevance'),
                Type.Literal('name'),
                Type.Literal('featureType'),
                Type.Literal('decisionDate'),
              ],
              { default: 'relevance' },
            ),
          ),
          outputSRS: Type.Optional(
            Type.Union(
              [
                Type.Literal(4326),
                Type.Literal(4269),
                Type.Literal(3005),
                Type.Literal(3857),
                Type.Literal(26907),
                Type.Literal(26908),
                Type.Literal(26909),
                Type.Literal(26910),
                Type.Literal(26911),
              ],
              { default: 4326 },
            ),
          ),
          embed: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
          outputStyle: Type.Optional(
            Type.Union([Type.Literal('summary'), Type.Literal('detail')], { default: 'summary' }),
          ),
          itemsPerPage: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          startIndex: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
    '/names/official/search',
    describeRoute({
      description:
        'Search for information about official geographical names by the text of the name itself.  Various options and filter parameters are available to refine the search.',
      responses: {
        '200': { description: 'A list of names matching the search criteria' },
        '400': { description: 'A required parameter is missing or invalid' },
      },
      summary: 'Search by name, limit to official names only',
      tags: ['search', 'name'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          outputFormat: Type.Optional(
            Type.Union(
              [Type.Literal('json'), Type.Literal('xml'), Type.Literal('kml'), Type.Literal('csv')],
              { default: 'json' },
            ),
          ),
          name: Type.String(),
          exactSpelling: Type.Optional(
            Type.Union([Type.Literal(0), Type.Literal(1)], { default: 0 }),
          ),
          featureClass: Type.Optional(Type.String({ default: '*' })),
          featureCategory: Type.Optional(Type.String({ default: '*' })),
          featureType: Type.Optional(Type.String({ default: '*' })),
          sortBy: Type.Optional(
            Type.Union(
              [
                Type.Literal('relevance'),
                Type.Literal('name'),
                Type.Literal('featureType'),
                Type.Literal('decisionDate'),
              ],
              { default: 'relevance' },
            ),
          ),
          outputSRS: Type.Optional(
            Type.Union(
              [
                Type.Literal(4326),
                Type.Literal(4269),
                Type.Literal(3005),
                Type.Literal(3857),
                Type.Literal(26907),
                Type.Literal(26908),
                Type.Literal(26909),
                Type.Literal(26910),
                Type.Literal(26911),
              ],
              { default: 4326 },
            ),
          ),
          embed: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
          outputStyle: Type.Optional(
            Type.Union([Type.Literal('summary'), Type.Literal('detail')], { default: 'summary' }),
          ),
          itemsPerPage: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          startIndex: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
    '/names/search',
    describeRoute({
      description:
        'Search for information about geographical names by the text of the name itself.  The response will include both official and unofficial names.  Various options and filter parameters are available to refine the search.',
      responses: {
        '200': { description: 'A list of names matching the search criteria' },
        '400': { description: 'A required parameter is missing or invalid' },
      },
      summary: 'Search by name',
      tags: ['search', 'name'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          outputFormat: Type.Optional(
            Type.Union(
              [Type.Literal('json'), Type.Literal('xml'), Type.Literal('kml'), Type.Literal('csv')],
              { default: 'json' },
            ),
          ),
          name: Type.String(),
          exactSpelling: Type.Optional(
            Type.Union([Type.Literal(0), Type.Literal(1)], { default: 0 }),
          ),
          featureClass: Type.Optional(Type.String({ default: '*' })),
          featureCategory: Type.Optional(Type.String({ default: '*' })),
          featureType: Type.Optional(Type.String({ default: '*' })),
          sortBy: Type.Optional(
            Type.Union(
              [
                Type.Literal('relevance'),
                Type.Literal('name'),
                Type.Literal('featureType'),
                Type.Literal('decisionDate'),
              ],
              { default: 'relevance' },
            ),
          ),
          outputSRS: Type.Optional(
            Type.Union(
              [
                Type.Literal(4326),
                Type.Literal(4269),
                Type.Literal(3005),
                Type.Literal(3857),
                Type.Literal(26907),
                Type.Literal(26908),
                Type.Literal(26909),
                Type.Literal(26910),
                Type.Literal(26911),
              ],
              { default: 4326 },
            ),
          ),
          embed: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
          outputStyle: Type.Optional(
            Type.Union([Type.Literal('summary'), Type.Literal('detail')], { default: 'summary' }),
          ),
          itemsPerPage: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          startIndex: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
    '/names/:nameId.:outputFormat',
    describeRoute({
      description: 'Get information about the geographical name with the specified nameId.',
      responses: {
        '200': { description: 'Information about the name with the specified nameId' },
        '404': {
          description:
            "The name with the given nameId doesn't exist, or the output format is invalid.",
        },
      },
      summary: 'Get a name by its nameId',
      tags: ['name'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          nameId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          outputFormat: Type.Optional(
            Type.Union(
              [
                Type.Literal('json'),
                Type.Literal('xml'),
                Type.Literal('kml'),
                Type.Literal('csv'),
                Type.Literal('html'),
              ],
              { default: 'json' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
