import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const teleporterHandler = new Hono()
  .get('/teleporter', (c) => { throw new Error('Not implemented') })
  .post(
    '/teleporter',
    sValidator(
      'form',
      z.object({
        file: z.file().exactOptional(),
        import: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .object({
                config: z
                  .stringbool()
                  .meta({ description: 'Import Pi-hole configuration', examples: [true] })
                  .exactOptional(),
                dhcp_leases: z
                  .stringbool()
                  .meta({ description: 'Import Pi-hole DHCP leases', examples: [true] })
                  .exactOptional(),
                gravity: z
                  .object({
                    group: z
                      .stringbool()
                      .meta({ description: "Import Pi-hole's groups table", examples: [true] })
                      .exactOptional(),
                    adlist: z
                      .stringbool()
                      .meta({ description: "Import Pi-hole's adlist table", examples: [true] })
                      .exactOptional(),
                    adlist_by_group: z
                      .stringbool()
                      .meta({
                        description: "Import Pi-hole's table relating adlist entries to groups",
                        examples: [true],
                      })
                      .exactOptional(),
                    domainlist: z
                      .stringbool()
                      .meta({ description: "Import Pi-hole's domainlist table", examples: [true] })
                      .exactOptional(),
                    domainlist_by_group: z
                      .stringbool()
                      .meta({
                        description: "Import Pi-hole's table relating domainlist entries to groups",
                        examples: [true],
                      })
                      .exactOptional(),
                    client: z
                      .stringbool()
                      .meta({ description: "Import Pi-hole's client table", examples: [true] })
                      .exactOptional(),
                    client_by_group: z
                      .stringbool()
                      .meta({
                        description: "Import Pi-hole's table relating client entries to groups",
                        examples: [true],
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
              })
              .nullable()
              .meta({
                description:
                  'A JSON object of files to import. If omitted, all files will be imported.',
              }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
