import { Elysia, t } from 'elysia'
import { AnnotationRequestSchema } from '../../components/schemas'
import { AnnotationsModel } from './model'

export const annotations = new Elysia()
  .model({ AnnotationRequest: AnnotationRequestSchema })
  .post('/annotations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AnnotationRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Annotation'],
      summary: 'Return a list of genes annotated to an ontology term',
      operationId: 'getAnnotationsUsingPOST',
    },
  })
  .get('/annotations/accId/:rgdId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnnotationsModel.getTermAccIdsUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Annotation'],
      summary: 'Returns a list ontology term accession IDs annotated to an rgd object',
      operationId: 'getTermAccIdsUsingGET',
    },
  })
  .get('/annotations/count/:accId/:includeChildren', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnnotationsModel.getAnnotationCountByAccIdUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Annotation'],
      summary: 'Returns annotation count for ontology accession ID',
      operationId: 'getAnnotationCountByAccIdUsingGET',
    },
  })
  .get('/annotations/count/:accId/:includeChildren/:includeChildren', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnnotationsModel.getAnnotationCountByAccIdAndSpeciesUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Annotation'],
      summary: 'Returns annotation count for ontology accession ID and speicies',
      operationId: 'getAnnotationCountByAccIdAndSpeciesUsingGET',
    },
  })
  .get(
    '/annotations/count/:accId/:includeChildren/:includeChildren/:objectType',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: AnnotationsModel.getAnnotationCountByAccIdAndObjectTypeUsingGETParams,
      response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Annotation'],
        summary: 'Returns annotation count for ontology accession ID and object type',
        operationId: 'getAnnotationCountByAccIdAndObjectTypeUsingGET',
      },
    },
  )
  .get('/annotations/reference/:refRgdId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnnotationsModel.getAnnotsByRefrerenceUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Annotation'],
      summary: 'Returns a list of annotations for a reference',
      operationId: 'getAnnotsByRefrerenceUsingGET',
    },
  })
  .get('/annotations/rgdId/:rgdId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnnotationsModel.getAnnotationsByRgdIdUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Annotation'],
      summary: 'Returns a list of annotations by RGD ID',
      operationId: 'getAnnotationsByRgdIdUsingGET',
    },
  })
  .get('/annotations/rgdId/:rgdId/:ontologyPrefix', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnnotationsModel.getAnnotationsByRgdIdAndOntologyUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Annotation'],
      summary: 'Returns a list of annotations by RGD ID and ontology prefix',
      operationId: 'getAnnotationsByRgdIdAndOntologyUsingGET',
    },
  })
  .get('/annotations/:accId/:speciesTypeKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnnotationsModel.getAnnotationsByAccIdAndRgdIdUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Annotation'],
      summary: 'Returns a list of annotations by RGD ID and ontology term accession ID',
      operationId: 'getAnnotationsByAccIdAndRgdIdUsingGET',
    },
  })
  .get('/annotations/:accId/:speciesTypeKey/:includeChildren', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnnotationsModel.getAnnotationsUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Annotation'],
      summary: "Returns a list annotations for an ontology term or a term and it's children",
      operationId: 'getAnnotationsUsingGET',
    },
  })
