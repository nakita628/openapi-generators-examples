import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Contract: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['member'] })),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Birth: Schema.optionalKey(
            Schema.Struct({
              City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Créteil'] })),
              Country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['FR'] })),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['19800101'] }),
              ),
              ZipCode: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['94000'] }),
              ),
            }),
          ),
          BirthName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
          Email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['paule@durand.fr'] }),
          ),
          FirstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paule'] })),
          IDFile: Schema.optionalKey(
            Schema.Struct({
              Content64Encoded: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PIHFPAH20FBIA='] }),
              ),
              Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['id.png'] })),
            }),
          ),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Durand'] })),
          Sex: Schema.optionalKey(Schema.Literals(['male', 'female'])),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Birth: Schema.optionalKey(
            Schema.Struct({
              City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Créteil'] })),
              Country: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['France'] }),
              ),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['19800101'] }),
              ),
              ZipCode: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['94000'] }),
              ),
            }),
          ),
          BirthName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
          Email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['paule@durand.fr'] }),
          ),
          FirstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paule'] })),
          IDFile: Schema.optionalKey(Schema.instanceOf(File)),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Durand'] })),
          Sex: Schema.optionalKey(Schema.Literals(['male', 'female'])),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Birth: Schema.optionalKey(
            Schema.Struct({
              City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Créteil'] })),
              Country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['FR'] })),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['19800101'] }),
              ),
              ZipCode: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['94000'] }),
              ),
            }),
          ),
          BirthName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
          Email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['paule@durand.fr'] }),
          ),
          FirstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paule'] })),
          IDFile: Schema.optionalKey(
            Schema.Struct({
              Content64Encoded: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['PIHFPAH20FBIA='] }),
              ),
              Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['id.png'] })),
            }),
          ),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Durand'] })),
          Sex: Schema.optionalKey(Schema.Literals(['male', 'female'])),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Birth: Schema.optionalKey(
            Schema.Struct({
              City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Créteil'] })),
              Country: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['France'] }),
              ),
              Date: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['19800101'] }),
              ),
              ZipCode: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['94000'] }),
              ),
            }),
          ),
          BirthName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
          Email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['paule@durand.fr'] }),
          ),
          FirstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paule'] })),
          IDFile: Schema.optionalKey(Schema.instanceOf(File)),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Durand'] })),
          Sex: Schema.optionalKey(Schema.Literals(['male', 'female'])),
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
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            Email: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['paule@durand.fr'] }),
            ),
          }),
          Schema.Struct({
            Email: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['paule@durand.fr'] }),
            ),
            EmailCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1256'] })),
            SMSCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['FAHF'] })),
          }),
        ]),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Contract: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['member'] })),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            Mobile: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: [33606060606] }),
            ),
          }),
          Schema.Struct({
            Mobile: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: [33606060606] }),
            ),
            Password: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['azerty'] }),
            ),
            SMSCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['FAHF'] })),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
