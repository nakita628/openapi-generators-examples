import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const profileHandler = new Hono()
  .get(
    '/profile',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
