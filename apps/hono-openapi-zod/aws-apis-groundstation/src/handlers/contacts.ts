import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  DependencyExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ListContactsResponseSchema,
  ContactStatusSchema,
} from '../components'

export const contactsHandler = new Hono().post(
  '/contacts',
  describeRoute({
    operationId: 'ListContacts',
    description:
      '<p>Returns a list of contacts.</p> <p>If <code>statusList</code> contains AVAILABLE, the request must include <code>groundStation</code>, <code>missionprofileArn</code>, and <code>satelliteArn</code>. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListContactsResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'DependencyException',
        content: { 'application/json': { schema: resolver(DependencyExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  ),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      endTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'End time of a contact in UTC.' }),
      groundStation: z
        .string()
        .regex(/^[ a-zA-Z0-9-._:=]{4,256}$/)
        .min(4)
        .max(500)
        .meta({ description: 'Name of a ground station.' })
        .exactOptional(),
      maxResults: z
        .int()
        .min(0)
        .max(100)
        .meta({ description: 'Maximum number of contacts returned.' })
        .exactOptional(),
      missionProfileArn: z
        .string()
        .meta({ description: 'ARN of a mission profile.' })
        .exactOptional(),
      nextToken: z
        .string()
        .regex(/^[A-Za-z0-9-\/+_.=]+$/)
        .min(3)
        .max(1000)
        .meta({
          description:
            'Next token returned in the request of a previous <code>ListContacts</code> call. Used to get the next page of results.',
        })
        .exactOptional(),
      satelliteArn: z.string().meta({ description: 'ARN of a satellite.' }).exactOptional(),
      startTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Start time of a contact in UTC.' }),
      statusList: z
        .array(ContactStatusSchema)
        .min(0)
        .max(500)
        .meta({ description: 'Status of a contact reservation.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
