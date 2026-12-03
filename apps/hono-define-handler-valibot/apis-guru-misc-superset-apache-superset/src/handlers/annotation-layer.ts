import { Hono } from 'hono'
import {
  getAnnotationLayerIndexHandler,
  postAnnotationLayerIndexHandler,
  deleteAnnotationLayerIndexHandler,
  getAnnotationLayerInfoHandler,
  getAnnotationLayerRelatedColumnNameHandler,
  getAnnotationLayerPkHandler,
  putAnnotationLayerPkHandler,
  deleteAnnotationLayerPkHandler,
  getAnnotationLayerPkAnnotationIndexHandler,
  postAnnotationLayerPkAnnotationIndexHandler,
  deleteAnnotationLayerPkAnnotationIndexHandler,
  getAnnotationLayerPkAnnotationAnnotationIdHandler,
  putAnnotationLayerPkAnnotationAnnotationIdHandler,
  deleteAnnotationLayerPkAnnotationAnnotationIdHandler,
} from '../routes'

export const annotationLayerHandler = new Hono()
  .get(
    '/annotation_layer/',
    getAnnotationLayerIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/annotation_layer/',
    postAnnotationLayerIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/annotation_layer/',
    deleteAnnotationLayerIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/annotation_layer/_info',
    getAnnotationLayerInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/annotation_layer/related/:column_name',
    getAnnotationLayerRelatedColumnNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/annotation_layer/:pk',
    getAnnotationLayerPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/annotation_layer/:pk',
    putAnnotationLayerPkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/annotation_layer/:pk',
    deleteAnnotationLayerPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/annotation_layer/:pk/annotation/',
    getAnnotationLayerPkAnnotationIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/annotation_layer/:pk/annotation/',
    postAnnotationLayerPkAnnotationIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/annotation_layer/:pk/annotation/',
    deleteAnnotationLayerPkAnnotationIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/annotation_layer/:pk/annotation/:annotation_id',
    getAnnotationLayerPkAnnotationAnnotationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/annotation_layer/:pk/annotation/:annotation_id',
    putAnnotationLayerPkAnnotationAnnotationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/annotation_layer/:pk/annotation/:annotation_id',
    deleteAnnotationLayerPkAnnotationAnnotationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
