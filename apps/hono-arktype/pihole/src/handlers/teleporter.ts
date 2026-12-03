import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const teleporterHandler = new Hono()
  .get('/teleporter', (c) => { throw new Error('Not implemented') })
  .post(
    '/teleporter',
    sValidator(
      'form',
      type({
        'file?': 'File',
        'import?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type({
              'config?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Import Pi-hole configuration'),
              'dhcp_leases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Import Pi-hole DHCP leases'),
              'gravity?': type({
                'group?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe("Import Pi-hole's groups table"),
                'adlist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe("Import Pi-hole's adlist table"),
                'adlist_by_group?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe("Import Pi-hole's table relating adlist entries to groups"),
                'domainlist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe("Import Pi-hole's domainlist table"),
                'domainlist_by_group?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe("Import Pi-hole's table relating domainlist entries to groups"),
                'client?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe("Import Pi-hole's client table"),
                'client_by_group?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe("Import Pi-hole's table relating client entries to groups"),
              }),
            }),
          )
            .or('null')
            .describe('A JSON object of files to import. If omitted, all files will be imported.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
