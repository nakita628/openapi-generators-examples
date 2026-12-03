import { Hono } from 'hono'
import {
  post20170829CertificatesHandler,
  get20170829JobsIdHandler,
  delete20170829JobsIdHandler,
  get20170829JobsHandler,
  post20170829JobsHandler,
  get20170829JobTemplatesHandler,
  post20170829JobTemplatesHandler,
  get20170829PresetsHandler,
  post20170829PresetsHandler,
  get20170829QueuesHandler,
  post20170829QueuesHandler,
  get20170829JobTemplatesNameHandler,
  put20170829JobTemplatesNameHandler,
  delete20170829JobTemplatesNameHandler,
  get20170829PolicyHandler,
  put20170829PolicyHandler,
  delete20170829PolicyHandler,
  get20170829PresetsNameHandler,
  put20170829PresetsNameHandler,
  delete20170829PresetsNameHandler,
  get20170829QueuesNameHandler,
  put20170829QueuesNameHandler,
  delete20170829QueuesNameHandler,
  post20170829EndpointsHandler,
  delete20170829CertificatesArnHandler,
  get20170829TagsArnHandler,
  put20170829TagsArnHandler,
  post20170829TagsHandler,
} from '../routes'

export const _20170829Handler = new Hono()
  .post(
    '/2017-08-29/certificates',
    post20170829CertificatesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2017-08-29/jobs/:id',
    get20170829JobsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2017-08-29/jobs/:id',
    delete20170829JobsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2017-08-29/jobs',
    get20170829JobsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2017-08-29/jobs',
    post20170829JobsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2017-08-29/jobTemplates',
    get20170829JobTemplatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2017-08-29/jobTemplates',
    post20170829JobTemplatesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2017-08-29/presets',
    get20170829PresetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2017-08-29/presets',
    post20170829PresetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2017-08-29/queues',
    get20170829QueuesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2017-08-29/queues',
    post20170829QueuesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2017-08-29/jobTemplates/:name',
    get20170829JobTemplatesNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2017-08-29/jobTemplates/:name',
    put20170829JobTemplatesNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2017-08-29/jobTemplates/:name',
    delete20170829JobTemplatesNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2017-08-29/policy',
    get20170829PolicyHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2017-08-29/policy',
    put20170829PolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2017-08-29/policy',
    delete20170829PolicyHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2017-08-29/presets/:name',
    get20170829PresetsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2017-08-29/presets/:name',
    put20170829PresetsNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2017-08-29/presets/:name',
    delete20170829PresetsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2017-08-29/queues/:name',
    get20170829QueuesNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2017-08-29/queues/:name',
    put20170829QueuesNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2017-08-29/queues/:name',
    delete20170829QueuesNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2017-08-29/endpoints',
    post20170829EndpointsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2017-08-29/certificates/:arn',
    delete20170829CertificatesArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2017-08-29/tags/:arn',
    get20170829TagsArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2017-08-29/tags/:arn',
    put20170829TagsArnHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2017-08-29/tags',
    post20170829TagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
