import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ApiSchema,
  ApiDeploymentSchema,
  ApiSpecSchema,
  ApiVersionSchema,
  ArtifactSchema,
  RollbackApiDeploymentRequestSchema,
  RollbackApiSpecRequestSchema,
  TagApiDeploymentRevisionRequestSchema,
  TagApiSpecRevisionRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/projects/:project/locations/:location/apis',
    sValidator('param', z.object({ project: z.string(), location: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        filter: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project/locations/:location/apis',
    sValidator('param', z.object({ project: z.string(), location: z.string() })),
    sValidator('query', z.object({ apiId: z.string().exactOptional() })),
    sValidator('json', ApiSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api',
    sValidator('param', z.object({ project: z.string(), location: z.string(), api: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project/locations/:location/apis/:api',
    sValidator('param', z.object({ project: z.string(), location: z.string(), api: z.string() })),
    sValidator('query', z.object({ force: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:project/locations/:location/apis/:api',
    sValidator('param', z.object({ project: z.string(), location: z.string(), api: z.string() })),
    sValidator(
      'query',
      z.object({
        updateMask: z.string().exactOptional(),
        allowMissing: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', ApiSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/deployments',
    sValidator('param', z.object({ project: z.string(), location: z.string(), api: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        filter: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project/locations/:location/apis/:api/deployments',
    sValidator('param', z.object({ project: z.string(), location: z.string(), api: z.string() })),
    sValidator('query', z.object({ apiDeploymentId: z.string().exactOptional() })),
    sValidator('json', ApiDeploymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        location: z.string(),
        api: z.string(),
        deployment: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        location: z.string(),
        api: z.string(),
        deployment: z.string(),
      }),
    ),
    sValidator('query', z.object({ force: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        location: z.string(),
        api: z.string(),
        deployment: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        updateMask: z.string().exactOptional(),
        allowMissing: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', ApiDeploymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment:deleteRevision',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        location: z.string(),
        api: z.string(),
        deployment: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment:listRevisions',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        location: z.string(),
        api: z.string(),
        deployment: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment:rollback',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        location: z.string(),
        api: z.string(),
        deployment: z.string(),
      }),
    ),
    sValidator('json', RollbackApiDeploymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment:tagRevision',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        location: z.string(),
        api: z.string(),
        deployment: z.string(),
      }),
    ),
    sValidator('json', TagApiDeploymentRevisionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/versions',
    sValidator('param', z.object({ project: z.string(), location: z.string(), api: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        filter: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project/locations/:location/apis/:api/versions',
    sValidator('param', z.object({ project: z.string(), location: z.string(), api: z.string() })),
    sValidator('query', z.object({ apiVersionId: z.string().exactOptional() })),
    sValidator('json', ApiVersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version',
    sValidator(
      'param',
      z.object({ project: z.string(), location: z.string(), api: z.string(), version: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version',
    sValidator(
      'param',
      z.object({ project: z.string(), location: z.string(), api: z.string(), version: z.string() }),
    ),
    sValidator('query', z.object({ force: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version',
    sValidator(
      'param',
      z.object({ project: z.string(), location: z.string(), api: z.string(), version: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        updateMask: z.string().exactOptional(),
        allowMissing: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', ApiVersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs',
    sValidator(
      'param',
      z.object({ project: z.string(), location: z.string(), api: z.string(), version: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        filter: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs',
    sValidator(
      'param',
      z.object({ project: z.string(), location: z.string(), api: z.string(), version: z.string() }),
    ),
    sValidator('query', z.object({ apiSpecId: z.string().exactOptional() })),
    sValidator('json', ApiSpecSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        location: z.string(),
        api: z.string(),
        version: z.string(),
        spec: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        location: z.string(),
        api: z.string(),
        version: z.string(),
        spec: z.string(),
      }),
    ),
    sValidator('query', z.object({ force: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        location: z.string(),
        api: z.string(),
        version: z.string(),
        spec: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        updateMask: z.string().exactOptional(),
        allowMissing: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', ApiSpecSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec:deleteRevision',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        location: z.string(),
        api: z.string(),
        version: z.string(),
        spec: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec:getContents',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        location: z.string(),
        api: z.string(),
        version: z.string(),
        spec: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec:listRevisions',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        location: z.string(),
        api: z.string(),
        version: z.string(),
        spec: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec:rollback',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        location: z.string(),
        api: z.string(),
        version: z.string(),
        spec: z.string(),
      }),
    ),
    sValidator('json', RollbackApiSpecRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec:tagRevision',
    sValidator(
      'param',
      z.object({
        project: z.string(),
        location: z.string(),
        api: z.string(),
        version: z.string(),
        spec: z.string(),
      }),
    ),
    sValidator('json', TagApiSpecRevisionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/artifacts',
    sValidator('param', z.object({ project: z.string(), location: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        filter: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project/locations/:location/artifacts',
    sValidator('param', z.object({ project: z.string(), location: z.string() })),
    sValidator('query', z.object({ artifactId: z.string().exactOptional() })),
    sValidator('json', ArtifactSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/artifacts/:artifact',
    sValidator(
      'param',
      z.object({ project: z.string(), location: z.string(), artifact: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:project/locations/:location/artifacts/:artifact',
    sValidator(
      'param',
      z.object({ project: z.string(), location: z.string(), artifact: z.string() }),
    ),
    sValidator('json', ArtifactSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project/locations/:location/artifacts/:artifact',
    sValidator(
      'param',
      z.object({ project: z.string(), location: z.string(), artifact: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project/locations/:location/artifacts/:artifact:getContents',
    sValidator(
      'param',
      z.object({ project: z.string(), location: z.string(), artifact: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
