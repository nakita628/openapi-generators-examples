import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const profileHandler = new Hono()
  .get(
    '/profile',
    tbValidator(
      'query',
      Type.Object({ Contract: Type.Optional(Type.String({ examples: ['member'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/profile',
    tbValidator(
      'json',
      Type.Object({
        Birth: Type.Optional(
          Type.Object({
            City: Type.Optional(Type.String({ examples: ['Créteil'] })),
            Country: Type.Optional(Type.String({ examples: ['FR'] })),
            Date: Type.Optional(Type.String({ examples: ['19800101'] })),
            ZipCode: Type.Optional(Type.String({ examples: ['94000'] })),
          }),
        ),
        BirthName: Type.Optional(Type.String({ examples: ['Dupond'] })),
        Email: Type.Optional(Type.String({ examples: ['paule@durand.fr'] })),
        FirstName: Type.Optional(Type.String({ examples: ['Paule'] })),
        IDFile: Type.Optional(
          Type.Object({
            Content64Encoded: Type.Optional(Type.String({ examples: ['PIHFPAH20FBIA='] })),
            Name: Type.Optional(Type.String({ examples: ['id.png'] })),
          }),
        ),
        Name: Type.Optional(Type.String({ examples: ['Durand'] })),
        Sex: Type.Optional(Type.Union([Type.Literal('male'), Type.Literal('female')])),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        Birth: Type.Optional(
          Type.Object({
            City: Type.Optional(Type.String({ examples: ['Créteil'] })),
            Country: Type.Optional(Type.String({ examples: ['France'] })),
            Date: Type.Optional(Type.String({ examples: ['19800101'] })),
            ZipCode: Type.Optional(Type.String({ examples: ['94000'] })),
          }),
        ),
        BirthName: Type.Optional(Type.String({ examples: ['Dupond'] })),
        Email: Type.Optional(Type.String({ examples: ['paule@durand.fr'] })),
        FirstName: Type.Optional(Type.String({ examples: ['Paule'] })),
        IDFile: Type.Optional(Type.String()),
        Name: Type.Optional(Type.String({ examples: ['Durand'] })),
        Sex: Type.Optional(Type.Union([Type.Literal('male'), Type.Literal('female')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/profile',
    tbValidator(
      'json',
      Type.Object({
        Birth: Type.Optional(
          Type.Object({
            City: Type.Optional(Type.String({ examples: ['Créteil'] })),
            Country: Type.Optional(Type.String({ examples: ['FR'] })),
            Date: Type.Optional(Type.String({ examples: ['19800101'] })),
            ZipCode: Type.Optional(Type.String({ examples: ['94000'] })),
          }),
        ),
        BirthName: Type.Optional(Type.String({ examples: ['Dupond'] })),
        Email: Type.Optional(Type.String({ examples: ['paule@durand.fr'] })),
        FirstName: Type.Optional(Type.String({ examples: ['Paule'] })),
        IDFile: Type.Optional(
          Type.Object({
            Content64Encoded: Type.Optional(Type.String({ examples: ['PIHFPAH20FBIA='] })),
            Name: Type.Optional(Type.String({ examples: ['id.png'] })),
          }),
        ),
        Name: Type.Optional(Type.String({ examples: ['Durand'] })),
        Sex: Type.Optional(Type.Union([Type.Literal('male'), Type.Literal('female')])),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        Birth: Type.Optional(
          Type.Object({
            City: Type.Optional(Type.String({ examples: ['Créteil'] })),
            Country: Type.Optional(Type.String({ examples: ['France'] })),
            Date: Type.Optional(Type.String({ examples: ['19800101'] })),
            ZipCode: Type.Optional(Type.String({ examples: ['94000'] })),
          }),
        ),
        BirthName: Type.Optional(Type.String({ examples: ['Dupond'] })),
        Email: Type.Optional(Type.String({ examples: ['paule@durand.fr'] })),
        FirstName: Type.Optional(Type.String({ examples: ['Paule'] })),
        IDFile: Type.Optional(Type.String()),
        Name: Type.Optional(Type.String({ examples: ['Durand'] })),
        Sex: Type.Optional(Type.Union([Type.Literal('male'), Type.Literal('female')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/profile/email',
    tbValidator(
      'json',
      Type.Union([
        Type.Object({ Email: Type.Optional(Type.String({ examples: ['paule@durand.fr'] })) }),
        Type.Object({
          Email: Type.Optional(Type.String({ examples: ['paule@durand.fr'] })),
          EmailCode: Type.Optional(Type.String({ examples: ['1256'] })),
          SMSCode: Type.Optional(Type.String({ examples: ['FAHF'] })),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/profile/id-file',
    tbValidator(
      'query',
      Type.Object({ Contract: Type.Optional(Type.String({ examples: ['member'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/profile/mobile',
    tbValidator(
      'json',
      Type.Union([
        Type.Object({ Mobile: Type.Optional(Type.String({ examples: [33606060606] })) }),
        Type.Object({
          Mobile: Type.Optional(Type.String({ examples: [33606060606] })),
          Password: Type.Optional(Type.String({ examples: ['azerty'] })),
          SMSCode: Type.Optional(Type.String({ examples: ['FAHF'] })),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
