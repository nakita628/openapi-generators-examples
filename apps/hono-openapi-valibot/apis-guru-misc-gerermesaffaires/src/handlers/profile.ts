import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(v.object({ Contract: v.pipe(v.string(), v.metadata({ examples: ['member'] })) })),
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
      v.partial(
        v.object({
          Birth: v.partial(
            v.object({
              City: v.pipe(v.string(), v.metadata({ examples: ['Créteil'] })),
              Country: v.pipe(v.string(), v.metadata({ examples: ['FR'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['19800101'] })),
              ZipCode: v.pipe(v.string(), v.metadata({ examples: ['94000'] })),
            }),
          ),
          BirthName: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          Email: v.pipe(v.string(), v.metadata({ examples: ['paule@durand.fr'] })),
          FirstName: v.pipe(v.string(), v.metadata({ examples: ['Paule'] })),
          IDFile: v.partial(
            v.object({
              Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['PIHFPAH20FBIA='] })),
              Name: v.pipe(v.string(), v.metadata({ examples: ['id.png'] })),
            }),
          ),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Durand'] })),
          Sex: v.picklist(['male', 'female']),
        }),
      ),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          Birth: v.partial(
            v.object({
              City: v.pipe(v.string(), v.metadata({ examples: ['Créteil'] })),
              Country: v.pipe(v.string(), v.metadata({ examples: ['France'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['19800101'] })),
              ZipCode: v.pipe(v.string(), v.metadata({ examples: ['94000'] })),
            }),
          ),
          BirthName: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          Email: v.pipe(v.string(), v.metadata({ examples: ['paule@durand.fr'] })),
          FirstName: v.pipe(v.string(), v.metadata({ examples: ['Paule'] })),
          IDFile: v.file(),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Durand'] })),
          Sex: v.picklist(['male', 'female']),
        }),
      ),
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
      v.partial(
        v.object({
          Birth: v.partial(
            v.object({
              City: v.pipe(v.string(), v.metadata({ examples: ['Créteil'] })),
              Country: v.pipe(v.string(), v.metadata({ examples: ['FR'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['19800101'] })),
              ZipCode: v.pipe(v.string(), v.metadata({ examples: ['94000'] })),
            }),
          ),
          BirthName: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          Email: v.pipe(v.string(), v.metadata({ examples: ['paule@durand.fr'] })),
          FirstName: v.pipe(v.string(), v.metadata({ examples: ['Paule'] })),
          IDFile: v.partial(
            v.object({
              Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['PIHFPAH20FBIA='] })),
              Name: v.pipe(v.string(), v.metadata({ examples: ['id.png'] })),
            }),
          ),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Durand'] })),
          Sex: v.picklist(['male', 'female']),
        }),
      ),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          Birth: v.partial(
            v.object({
              City: v.pipe(v.string(), v.metadata({ examples: ['Créteil'] })),
              Country: v.pipe(v.string(), v.metadata({ examples: ['France'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['19800101'] })),
              ZipCode: v.pipe(v.string(), v.metadata({ examples: ['94000'] })),
            }),
          ),
          BirthName: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          Email: v.pipe(v.string(), v.metadata({ examples: ['paule@durand.fr'] })),
          FirstName: v.pipe(v.string(), v.metadata({ examples: ['Paule'] })),
          IDFile: v.file(),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Durand'] })),
          Sex: v.picklist(['male', 'female']),
        }),
      ),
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
      v.union([
        v.partial(
          v.object({ Email: v.pipe(v.string(), v.metadata({ examples: ['paule@durand.fr'] })) }),
        ),
        v.partial(
          v.object({
            Email: v.pipe(v.string(), v.metadata({ examples: ['paule@durand.fr'] })),
            EmailCode: v.pipe(v.string(), v.metadata({ examples: ['1256'] })),
            SMSCode: v.pipe(v.string(), v.metadata({ examples: ['FAHF'] })),
          }),
        ),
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
      v.partial(v.object({ Contract: v.pipe(v.string(), v.metadata({ examples: ['member'] })) })),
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
      v.union([
        v.partial(
          v.object({ Mobile: v.pipe(v.string(), v.metadata({ examples: [33606060606] })) }),
        ),
        v.partial(
          v.object({
            Mobile: v.pipe(v.string(), v.metadata({ examples: [33606060606] })),
            Password: v.pipe(v.string(), v.metadata({ examples: ['azerty'] })),
            SMSCode: v.pipe(v.string(), v.metadata({ examples: ['FAHF'] })),
          }),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
