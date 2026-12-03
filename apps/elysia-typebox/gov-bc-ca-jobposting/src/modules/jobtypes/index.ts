import { Elysia } from 'elysia'
import { ErrorSchema, JobTypeSchema, JobTypeIDSchema } from '../../components/schemas'
import { JobtypesModel } from './model'

export const jobtypes = new Elysia()
  .model({ Error: ErrorSchema, JobType: JobTypeSchema, JobTypeID: JobTypeIDSchema })
  .get('/jobTypes', () => { throw new Error('Not implemented') }, {
    response: { 200: JobtypesModel.getJobTypesResponse200, default: 'Error' },
    detail: {
      tags: ['Job Feed'],
      summary: 'Job Types',
      description:
        "The Job Types endpoint returns details of all of the\njob types defined in WorkBC's Job Board. The response includes the\nid and caption.\n",
      operationId: 'getJobTypes',
    },
  })
