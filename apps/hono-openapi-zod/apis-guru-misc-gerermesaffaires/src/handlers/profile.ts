import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { PartialProfileResponse, ProfileResponse } from '../components'

export const profileHandler = new Hono()
  .get(
    '/profile',
    describeRoute({
      description: 'Returns status of member',
      responses: { '200': PartialProfileResponse },
      security: [{ gma_auth: ['owner'] }],
    }),
    validator(
      'query',
      z.object({
        Contract: z
          .string()
          .meta({ examples: ['member'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/profile',
    describeRoute({
      description: 'create infos of profile',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['owner'] }],
    }),
    validator(
      'json',
      z.object({
        Birth: z
          .object({
            City: z
              .string()
              .meta({ examples: ['Créteil'] })
              .exactOptional(),
            Country: z
              .string()
              .meta({ examples: ['FR'] })
              .exactOptional(),
            Date: z
              .string()
              .meta({ examples: ['19800101'] })
              .exactOptional(),
            ZipCode: z
              .string()
              .meta({ examples: ['94000'] })
              .exactOptional(),
          })
          .exactOptional(),
        BirthName: z
          .string()
          .meta({ examples: ['Dupond'] })
          .exactOptional(),
        Email: z
          .string()
          .meta({ examples: ['paule@durand.fr'] })
          .exactOptional(),
        FirstName: z
          .string()
          .meta({ examples: ['Paule'] })
          .exactOptional(),
        IDFile: z
          .object({
            Content64Encoded: z
              .string()
              .meta({ examples: ['PIHFPAH20FBIA='] })
              .exactOptional(),
            Name: z
              .string()
              .meta({ examples: ['id.png'] })
              .exactOptional(),
          })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Durand'] })
          .exactOptional(),
        Sex: z.enum(['male', 'female']).exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        Birth: z
          .object({
            City: z
              .string()
              .meta({ examples: ['Créteil'] })
              .exactOptional(),
            Country: z
              .string()
              .meta({ examples: ['France'] })
              .exactOptional(),
            Date: z
              .string()
              .meta({ examples: ['19800101'] })
              .exactOptional(),
            ZipCode: z
              .string()
              .meta({ examples: ['94000'] })
              .exactOptional(),
          })
          .exactOptional(),
        BirthName: z
          .string()
          .meta({ examples: ['Dupond'] })
          .exactOptional(),
        Email: z
          .string()
          .meta({ examples: ['paule@durand.fr'] })
          .exactOptional(),
        FirstName: z
          .string()
          .meta({ examples: ['Paule'] })
          .exactOptional(),
        IDFile: z.file().exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Durand'] })
          .exactOptional(),
        Sex: z.enum(['male', 'female']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/profile',
    describeRoute({
      description: 'modify infos of profile',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['owner'] }],
    }),
    validator(
      'json',
      z.object({
        Birth: z
          .object({
            City: z
              .string()
              .meta({ examples: ['Créteil'] })
              .exactOptional(),
            Country: z
              .string()
              .meta({ examples: ['FR'] })
              .exactOptional(),
            Date: z
              .string()
              .meta({ examples: ['19800101'] })
              .exactOptional(),
            ZipCode: z
              .string()
              .meta({ examples: ['94000'] })
              .exactOptional(),
          })
          .exactOptional(),
        BirthName: z
          .string()
          .meta({ examples: ['Dupond'] })
          .exactOptional(),
        Email: z
          .string()
          .meta({ examples: ['paule@durand.fr'] })
          .exactOptional(),
        FirstName: z
          .string()
          .meta({ examples: ['Paule'] })
          .exactOptional(),
        IDFile: z
          .object({
            Content64Encoded: z
              .string()
              .meta({ examples: ['PIHFPAH20FBIA='] })
              .exactOptional(),
            Name: z
              .string()
              .meta({ examples: ['id.png'] })
              .exactOptional(),
          })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Durand'] })
          .exactOptional(),
        Sex: z.enum(['male', 'female']).exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        Birth: z
          .object({
            City: z
              .string()
              .meta({ examples: ['Créteil'] })
              .exactOptional(),
            Country: z
              .string()
              .meta({ examples: ['France'] })
              .exactOptional(),
            Date: z
              .string()
              .meta({ examples: ['19800101'] })
              .exactOptional(),
            ZipCode: z
              .string()
              .meta({ examples: ['94000'] })
              .exactOptional(),
          })
          .exactOptional(),
        BirthName: z
          .string()
          .meta({ examples: ['Dupond'] })
          .exactOptional(),
        Email: z
          .string()
          .meta({ examples: ['paule@durand.fr'] })
          .exactOptional(),
        FirstName: z
          .string()
          .meta({ examples: ['Paule'] })
          .exactOptional(),
        IDFile: z.file().exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Durand'] })
          .exactOptional(),
        Sex: z.enum(['male', 'female']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/profile/email',
    describeRoute({
      description: 'modify email of profile',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['owner'] }],
    }),
    validator(
      'json',
      z.xor([
        z.object({
          Email: z
            .string()
            .meta({ examples: ['paule@durand.fr'] })
            .exactOptional(),
        }),
        z.object({
          Email: z
            .string()
            .meta({ examples: ['paule@durand.fr'] })
            .exactOptional(),
          EmailCode: z
            .string()
            .meta({ examples: ['1256'] })
            .exactOptional(),
          SMSCode: z
            .string()
            .meta({ examples: ['FAHF'] })
            .exactOptional(),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/profile/id-file',
    describeRoute({
      description: 'Returns status of member',
      responses: { '200': ProfileResponse },
    }),
    validator(
      'query',
      z.object({
        Contract: z
          .string()
          .meta({ examples: ['member'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/profile/mobile',
    describeRoute({
      description: 'modify mobile of profile',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['owner'] }],
    }),
    validator(
      'json',
      z.xor([
        z.object({
          Mobile: z
            .string()
            .meta({ examples: [33606060606] })
            .exactOptional(),
        }),
        z.object({
          Mobile: z
            .string()
            .meta({ examples: [33606060606] })
            .exactOptional(),
          Password: z
            .string()
            .meta({ examples: ['azerty'] })
            .exactOptional(),
          SMSCode: z
            .string()
            .meta({ examples: ['FAHF'] })
            .exactOptional(),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
