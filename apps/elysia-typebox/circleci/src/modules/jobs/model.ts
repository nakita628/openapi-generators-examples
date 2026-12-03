import { t, type UnwrapSchema } from 'elysia'

export const JobsModel = {
  cancelJobByJobIDParams: t.Object({ 'job-id': t.String({ format: 'uuid' }) }),
  cancelJobByJobIDResponse200: t.Object(
    { message: t.String({ description: 'A human-readable message' }) },
    { title: 'MessageResponse', description: 'message response' },
  ),
  cancelJobByJobIDResponse400: t.Object(
    { message: t.String({ description: 'A human-readable message' }) },
    { title: 'MessageResponse', description: 'message response' },
  ),
  cancelJobByJobIDResponse401: t.Object(
    { message: t.String({ description: 'A human-readable message' }) },
    { title: 'MessageResponse', description: 'message response' },
  ),
  cancelJobByJobIDResponse403: t.Object(
    { message: t.String({ description: 'A human-readable message' }) },
    { title: 'MessageResponse', description: 'message response' },
  ),
  cancelJobByJobIDResponse404: t.Object(
    { message: t.String({ description: 'A human-readable message' }) },
    { title: 'MessageResponse', description: 'message response' },
  ),
  cancelJobByJobIDResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  getJobParams: t.Object({ job_id: t.String({ format: 'uuid' }) }),
  getJobResponse400: t.Object(
    { message: t.Optional(t.String({ default: 'Unexpected request body provided.' })) },
    { additionalProperties: false },
  ),
  getJobResponse401: t.Object({ message: t.Optional(t.String()) }, { additionalProperties: false }),
  getJobResponse404: t.Object({ message: t.Optional(t.String()) }, { additionalProperties: false }),
  getJobResponse429: t.Object(
    { message: t.Optional(t.String({ default: 'Rate limit exceeded.' })) },
    { additionalProperties: false },
  ),
  getJobResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
} as const

export type JobsModel = { [k in keyof typeof JobsModel]: UnwrapSchema<(typeof JobsModel)[k]> }
