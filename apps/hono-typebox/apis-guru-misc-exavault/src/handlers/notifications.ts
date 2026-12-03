import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const notificationsHandler = new Hono()
  .get(
    '/notifications',
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Union([
            Type.Literal('file'),
            Type.Literal('folder'),
            Type.Literal('shared_folder'),
            Type.Literal('send_receipt'),
            Type.Literal('share_receipt'),
            Type.Literal('file_drop'),
          ]),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(
          Type.Union([Type.Literal('resource'), Type.Literal('share'), Type.Literal('user')]),
        ),
        action: Type.Optional(
          Type.Union(
            [
              Type.Literal('connect'),
              Type.Literal('download'),
              Type.Literal('upload'),
              Type.Literal('delete'),
              Type.Literal('all'),
            ],
            { examples: ['all'] },
          ),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications',
    tbValidator(
      'header',
      Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        action: Type.Union(
          [
            Type.Literal('upload'),
            Type.Literal('download'),
            Type.Literal('delete'),
            Type.Literal('all'),
          ],
          {
            description:
              'Type of action be notified about. Notifications will only be fired for the given type of action. Valid choices are **upload**, **download**, **delete** or **all** (upload/download/delete)',
            examples: ['upload'],
          },
        ),
        message: Type.Optional(
          Type.String({ description: 'Custom message to include in notification emails.' }),
        ),
        recipients: Type.Optional(
          Type.Array(Type.String({ format: 'email' }), {
            description:
              "Email addresses to send notification emails to. If not specified, sends to the current user's email address.",
            examples: [['myemail@example.com']],
          }),
        ),
        resource: Type.String({
          description:
            'Resources for this notification. See details on [how to specify resources](#section/Identifying-Resources) above.',
        }),
        sendEmail: Type.Boolean({
          description:
            'Set to true if the user should be notified by email when the notification is triggered.',
          examples: [true],
        }),
        type: Type.Union([Type.Literal('file'), Type.Literal('folder')], {
          description:
            "What kind of notification you're making. Valid choices are:\n\n- **file** to monitor activity for a file resource\n- **folder** to monitor activity for a folder resource",
          examples: ['file'],
        }),
        usernames: Type.Array(Type.String(), {
          description:
            "Determines which users' actions should trigger the notification. \n\nRather than listing  individual users, you can also use 3 special options:\n\n- **notice\\_user\\_all** for activity by any user or share recipient\n- **notice\\_user\\_all\\_users** for activity only by user accounts\n- **notice\\_user\\_all\\_recipient** for activity only by share recipients",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notifications/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/notifications/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        action: Type.Optional(
          Type.Union(
            [
              Type.Literal('upload'),
              Type.Literal('download'),
              Type.Literal('delete'),
              Type.Literal('all'),
            ],
            {
              description:
                'Type of action be notified about. Notifications will only be sent for the given type of action. Valid choices are **upload**, **download**, **delete** or **all** (upload/download/delete)',
              examples: ['all'],
            },
          ),
        ),
        message: Type.Optional(
          Type.String({
            description:
              'Custom message to insert into the notification emails, along with the matching activity.',
          }),
        ),
        recipients: Type.Optional(
          Type.Array(Type.String({ format: 'email' }), {
            description:
              "Email addresses to send notification emails to. If empty, sends to the current user's email address.",
            examples: [['myemail@example.com']],
          }),
        ),
        sendEmail: Type.Optional(
          Type.Boolean({
            description:
              'Whether an email should be sent to the recipients when matching activity happens.',
            examples: [true],
          }),
        ),
        usernames: Type.Optional(
          Type.Array(Type.String(), {
            description:
              "Determines which users' actions should trigger the notification. \n\nRather than listing  individual users, you can also use 3 special options:\n\n- **notice\\_user\\_all** for activity by any user or share recipient\n- **notice\\_user\\_all\\_users** for activity only by user accounts\n- **notice\\_user\\_all\\_recipients** for activity only by share recipients",
            examples: [['notice_user_all']],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
