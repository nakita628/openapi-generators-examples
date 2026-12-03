import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AnnotationSchema, AnnotationRequestSchema, MapPairSchema } from '../components'

export const annotationsHandler = new Hono()
  .post(
    '/annotations/',
    describeRoute({
      operationId: 'getAnnotationsUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(AnnotationSchema).array()) } },
          description: 'OK',
        },
        '201': { description: 'Created' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return a list of genes annotated to an ontology term',
      tags: ['Annotation'],
    }),
    validator('json', AnnotationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotations/accId/:rgdId',
    describeRoute({
      operationId: 'getTermAccIdsUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(MapPairSchema).array()) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a list ontology term accession IDs annotated to an rgd object',
      tags: ['Annotation'],
    }),
    validator(
      'param',
      type({
        rgdId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotations/count/:accId/:includeChildren',
    describeRoute({
      operationId: 'getAnnotationCountByAccIdUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns annotation count for ontology accession ID',
      tags: ['Annotation'],
    }),
    validator(
      'param',
      type({
        accId: 'string',
        includeChildren: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotations/count/:accId/:speciesTypeKey/:includeChildren',
    describeRoute({
      operationId: 'getAnnotationCountByAccIdAndSpeciesUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns annotation count for ontology accession ID and speicies',
      tags: ['Annotation'],
    }),
    validator(
      'param',
      type({
        accId: 'string',
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        includeChildren: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotations/count/:accId/:speciesTypeKey/:includeChildren/:objectType',
    describeRoute({
      operationId: 'getAnnotationCountByAccIdAndObjectTypeUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns annotation count for ontology accession ID and object type',
      tags: ['Annotation'],
    }),
    validator(
      'param',
      type({
        accId: 'string',
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        includeChildren: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        objectType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotations/reference/:refRgdId',
    describeRoute({
      operationId: 'getAnnotsByRefrerenceUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(AnnotationSchema).array()) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a list of annotations for a reference',
      tags: ['Annotation'],
    }),
    validator(
      'param',
      type({
        refRgdId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotations/rgdId/:rgdId',
    describeRoute({
      operationId: 'getAnnotationsByRgdIdUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(AnnotationSchema).array()) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a list of annotations by RGD ID',
      tags: ['Annotation'],
    }),
    validator(
      'param',
      type({
        rgdId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotations/rgdId/:rgdId/:ontologyPrefix',
    describeRoute({
      operationId: 'getAnnotationsByRgdIdAndOntologyUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(AnnotationSchema).array()) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a list of annotations by RGD ID and ontology prefix',
      tags: ['Annotation'],
    }),
    validator(
      'param',
      type({
        rgdId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ontologyPrefix: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotations/:accId/:rgdId',
    describeRoute({
      operationId: 'getAnnotationsByAccIdAndRgdIdUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(AnnotationSchema).array()) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a list of annotations by RGD ID and ontology term accession ID',
      tags: ['Annotation'],
    }),
    validator(
      'param',
      type({
        accId: 'string',
        rgdId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotations/:accId/:speciesTypeKey/:includeChildren',
    describeRoute({
      operationId: 'getAnnotationsUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(AnnotationSchema).array()) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: "Returns a list annotations for an ontology term or a term and it's children",
      tags: ['Annotation'],
    }),
    validator(
      'param',
      type({
        accId: 'string',
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        includeChildren: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
