import { Elysia } from 'elysia'
import {
  ErrorSchema,
  JobSchema,
  JobFeedResponseSchema,
  JobTypeSchema,
  JobTypeIDSchema,
  LocationSchema,
  MajorProjectSchema,
  RecordTypeSchema,
  RegionSchema,
  RegionIDSchema,
} from '../../components/schemas'
import { JobsModel } from './model'

export const jobs = new Elysia()
  .model({
    Error: ErrorSchema,
    Job: JobSchema,
    JobFeedResponse: JobFeedResponseSchema,
    JobType: JobTypeSchema,
    JobTypeID: JobTypeIDSchema,
    Location: LocationSchema,
    MajorProject: MajorProjectSchema,
    RecordType: RecordTypeSchema,
    Region: RegionSchema,
    RegionID: RegionIDSchema,
  })
  .post('/jobs', ({ body }) => { throw new Error('Not implemented') }, {
    body: JobsModel.postJobsBody,
    response: { 200: 'JobFeedResponse', default: 'Error' },
    detail: {
      tags: ['Job Feed'],
      summary: 'Job Feed',
      description:
        'The job feed endpoint returns an array of job records that satisfy the supplied criteria.',
      operationId: 'postJobs',
    },
  })
