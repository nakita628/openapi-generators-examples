import { t, type UnwrapSchema } from 'elysia'

export const TeleporterModel = {
  get_teleporterResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  get_teleporterResponse403: t.Intersect([
    t.Object(
      {
        error: t.Optional(
          t.Object({
            key: t.Optional(
              t.String({ example: 'forbidden', description: 'Machine-readable error type' }),
            ),
            message: t.Optional(
              t.String({
                example: 'Unable to change configuration (read-only)',
                description: 'Human-readable error message',
              }),
            ),
            hint: t.Optional(
              t.Union([
                t.String({
                  example:
                    'The current CLI session is not allowed to modify Pi-hole config settings',
                  description: 'Further details',
                }),
                t.Null(),
              ]),
            ),
          }),
        ),
      },
      {
        description:
          'Forbidden (the session is authenticated but not allowed to perform this action)',
      },
    ),
    t.Unknown(),
  ]),
  post_teleporterBody: t.Form({
    file: t.Optional(t.File()),
    import: t.Optional(
      t.Union([
        t.Form(
          {
            config: t.Optional(
              t.BooleanString({ example: true, description: 'Import Pi-hole configuration' }),
            ),
            dhcp_leases: t.Optional(
              t.BooleanString({ example: true, description: 'Import Pi-hole DHCP leases' }),
            ),
            gravity: t.Optional(
              t.Form({
                group: t.Optional(
                  t.BooleanString({ example: true, description: "Import Pi-hole's groups table" }),
                ),
                adlist: t.Optional(
                  t.BooleanString({ example: true, description: "Import Pi-hole's adlist table" }),
                ),
                adlist_by_group: t.Optional(
                  t.BooleanString({
                    example: true,
                    description: "Import Pi-hole's table relating adlist entries to groups",
                  }),
                ),
                domainlist: t.Optional(
                  t.BooleanString({
                    example: true,
                    description: "Import Pi-hole's domainlist table",
                  }),
                ),
                domainlist_by_group: t.Optional(
                  t.BooleanString({
                    example: true,
                    description: "Import Pi-hole's table relating domainlist entries to groups",
                  }),
                ),
                client: t.Optional(
                  t.BooleanString({ example: true, description: "Import Pi-hole's client table" }),
                ),
                client_by_group: t.Optional(
                  t.BooleanString({
                    example: true,
                    description: "Import Pi-hole's table relating client entries to groups",
                  }),
                ),
              }),
            ),
          },
          {
            description:
              'A JSON object of files to import. If omitted, all files will be imported.',
          },
        ),
        t.Null(),
      ]),
    ),
  }),
  post_teleporterResponse200: t.Intersect([
    t.Object({
      files: t.Optional(
        t.Array(t.String(), {
          description: 'Files (and gravity tables) imported from the archive',
        }),
      ),
    }),
    t.Unknown(),
  ]),
  post_teleporterResponse400: t.Intersect([t.Unknown(), t.Unknown()]),
  post_teleporterResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  post_teleporterResponse403: t.Intersect([t.Unknown(), t.Unknown()]),
} as const

export type TeleporterModel = {
  [k in keyof typeof TeleporterModel]: UnwrapSchema<(typeof TeleporterModel)[k]>
}
