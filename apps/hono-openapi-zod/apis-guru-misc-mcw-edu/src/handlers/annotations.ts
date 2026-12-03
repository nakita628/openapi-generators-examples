import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AnnotationSchema, AnnotationRequestSchema, MapPairSchema } from '../components'

export const annotationsHandler = new Hono()
  .post(
    '/annotations/',
    describeRoute({
      operationId: 'getAnnotationsUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.array(AnnotationSchema)) } },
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
          content: { '*/*': { schema: resolver(z.array(MapPairSchema)) } },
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
      z.object({
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotations/count/:accId/:includeChildren',
    describeRoute({
      operationId: 'getAnnotationCountByAccIdUsingGET',
      responses: {
        '200': { content: { '*/*': { schema: resolver(z.int32()) } }, description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns annotation count for ontology accession ID',
      tags: ['Annotation'],
    }),
    validator('param', z.object({ accId: z.string(), includeChildren: z.stringbool() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotations/count/:accId/:speciesTypeKey/:includeChildren',
    describeRoute({
      operationId: 'getAnnotationCountByAccIdAndSpeciesUsingGET',
      responses: {
        '200': { content: { '*/*': { schema: resolver(z.int32()) } }, description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns annotation count for ontology accession ID and speicies',
      tags: ['Annotation'],
    }),
    validator(
      'param',
      z.object({
        accId: z.string(),
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        includeChildren: z.stringbool(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotations/count/:accId/:speciesTypeKey/:includeChildren/:objectType',
    describeRoute({
      operationId: 'getAnnotationCountByAccIdAndObjectTypeUsingGET',
      responses: {
        '200': { content: { '*/*': { schema: resolver(z.int32()) } }, description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns annotation count for ontology accession ID and object type',
      tags: ['Annotation'],
    }),
    validator(
      'param',
      z.object({
        accId: z.string(),
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        includeChildren: z.stringbool(),
        objectType: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
          content: { '*/*': { schema: resolver(z.array(AnnotationSchema)) } },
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
      z.object({
        refRgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
          content: { '*/*': { schema: resolver(z.array(AnnotationSchema)) } },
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
      z.object({
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
          content: { '*/*': { schema: resolver(z.array(AnnotationSchema)) } },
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
      z.object({
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        ontologyPrefix: z.string(),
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
          content: { '*/*': { schema: resolver(z.array(AnnotationSchema)) } },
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
      z.object({
        accId: z.string(),
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
          content: { '*/*': { schema: resolver(z.array(AnnotationSchema)) } },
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
      z.object({
        accId: z.string(),
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        includeChildren: z.stringbool(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
