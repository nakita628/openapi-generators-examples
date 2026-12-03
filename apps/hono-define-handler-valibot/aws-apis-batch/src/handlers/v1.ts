import { Hono } from 'hono'
import {
  postV1CanceljobHandler,
  postV1CreatecomputeenvironmentHandler,
  postV1CreatejobqueueHandler,
  postV1CreateschedulingpolicyHandler,
  postV1DeletecomputeenvironmentHandler,
  postV1DeletejobqueueHandler,
  postV1DeleteschedulingpolicyHandler,
  postV1DeregisterjobdefinitionHandler,
  postV1DescribecomputeenvironmentsHandler,
  postV1DescribejobdefinitionsHandler,
  postV1DescribejobqueuesHandler,
  postV1DescribejobsHandler,
  postV1DescribeschedulingpoliciesHandler,
  postV1ListjobsHandler,
  postV1ListschedulingpoliciesHandler,
  getV1TagsResourceArnHandler,
  postV1TagsResourceArnHandler,
  postV1RegisterjobdefinitionHandler,
  postV1SubmitjobHandler,
  postV1TerminatejobHandler,
  deleteV1TagsResourceArnTagKeysHandler,
  postV1UpdatecomputeenvironmentHandler,
  postV1UpdatejobqueueHandler,
  postV1UpdateschedulingpolicyHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/canceljob',
    postV1CanceljobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/createcomputeenvironment',
    postV1CreatecomputeenvironmentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/createjobqueue',
    postV1CreatejobqueueHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/createschedulingpolicy',
    postV1CreateschedulingpolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/deletecomputeenvironment',
    postV1DeletecomputeenvironmentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/deletejobqueue',
    postV1DeletejobqueueHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/deleteschedulingpolicy',
    postV1DeleteschedulingpolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/deregisterjobdefinition',
    postV1DeregisterjobdefinitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/describecomputeenvironments',
    postV1DescribecomputeenvironmentsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/describejobdefinitions',
    postV1DescribejobdefinitionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/describejobqueues',
    postV1DescribejobqueuesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/describejobs',
    postV1DescribejobsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/describeschedulingpolicies',
    postV1DescribeschedulingpoliciesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/listjobs',
    postV1ListjobsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/listschedulingpolicies',
    postV1ListschedulingpoliciesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/tags/:resourceArn',
    getV1TagsResourceArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/tags/:resourceArn',
    postV1TagsResourceArnHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/registerjobdefinition',
    postV1RegisterjobdefinitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/submitjob',
    postV1SubmitjobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/terminatejob',
    postV1TerminatejobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/tags/:resourceArn#tagKeys',
    deleteV1TagsResourceArnTagKeysHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/updatecomputeenvironment',
    postV1UpdatecomputeenvironmentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/updatejobqueue',
    postV1UpdatejobqueueHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/updateschedulingpolicy',
    postV1UpdateschedulingpolicyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
