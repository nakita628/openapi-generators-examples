import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const businessGroupsHandler = new Hono()
  .get(
    '/business-groups',
    tbValidator(
      'query',
      Type.Object({ Name: Type.Optional(Type.String({ examples: ['Dupond'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business-groups',
    tbValidator(
      'json',
      Type.Object({ Name: Type.Optional(Type.String({ examples: ['Client Durand'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/business-groups',
    tbValidator(
      'json',
      Type.Object({ Name: Type.Optional(Type.String({ examples: ['Client Durand'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business-groups/all',
    tbValidator('query', Type.Object({ Name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business-groups/:id',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['P18784'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business-groups/:id/spaces',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['P18784'] }) })),
    tbValidator(
      'query',
      Type.Object({
        Name: Type.Optional(Type.String({ examples: ['Mon Entreprise'] })),
        Type: Type.Optional(
          Type.Union(
            [
              Type.Literal('private'),
              Type.Literal('enterprise'),
              Type.Literal('company'),
              Type.Literal('association'),
            ],
            { examples: ['private'] },
          ),
        ),
        RegistrationNumber: Type.Optional(Type.String({ examples: ['12345'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/business-groups/:id/spaces/:spaceId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P18784'] }),
        spaceId: Type.String({ examples: ['P18784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business-groups/:id/spaces/:spaceId/legal-entities/:personId/customers/:folderId/guest-in-space',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P18784'] }),
        spaceId: Type.String({ examples: ['P18784'] }),
        personId: Type.String({ examples: ['P18784'] }),
        folderId: Type.String({ examples: ['P18784'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Groups: Type.Optional(
          Type.Union(
            [Type.Literal('tax'), Type.Literal('wealth management'), Type.Literal('legal')],
            { examples: [['tax', 'legal']] },
          ),
        ),
        Role: Type.Optional(
          Type.Union([Type.Literal('collaborator'), Type.Literal('manager')], {
            examples: ['collaborator'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business-groups/:id/spaces/:spaceId/legal-entities/:personId/customers/:folderId/spaces',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P18784'] }),
        spaceId: Type.String({ examples: ['P18784'] }),
        personId: Type.String({ examples: ['P18784'] }),
        folderId: Type.String({ examples: ['P18784'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Logo: Type.Optional(
          Type.Object({
            Content64Encoded: Type.Optional(Type.String({ examples: ['NIFHAZFA07GA='] })),
            Name: Type.Optional(Type.String({ examples: ['toto.png'] })),
          }),
        ),
        Name: Type.Optional(Type.String({ examples: ['Mon Entreprise'] })),
        TemplateSpaceId: Type.Optional(Type.String({ examples: ['PKOJOFOFKAOKF'] })),
        Type: Type.Optional(
          Type.Union(
            [Type.Literal('enterprise'), Type.Literal('company'), Type.Literal('association')],
            { examples: ['company'] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
