import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const profileHandler = new Hono()
  .get(
    '/profile',
    sValidator(
      'query',
      v.partial(v.object({ Contract: v.pipe(v.string(), v.metadata({ examples: ['member'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/profile',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'query',
      v.partial(v.object({ Contract: v.pipe(v.string(), v.metadata({ examples: ['member'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/profile/mobile',
    sValidator(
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
