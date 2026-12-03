import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const teleporterHandler = new Hono()
  .get('/teleporter', (c) => { throw new Error('Not implemented') })
  .post(
    '/teleporter',
    sValidator(
      'form',
      v.partial(
        v.object({
          file: v.file(),
          import: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.partial(
                  v.object({
                    config: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description('Import Pi-hole configuration'),
                      v.metadata({ examples: [true] }),
                    ),
                    dhcp_leases: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description('Import Pi-hole DHCP leases'),
                      v.metadata({ examples: [true] }),
                    ),
                    gravity: v.partial(
                      v.object({
                        group: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description("Import Pi-hole's groups table"),
                          v.metadata({ examples: [true] }),
                        ),
                        adlist: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description("Import Pi-hole's adlist table"),
                          v.metadata({ examples: [true] }),
                        ),
                        adlist_by_group: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description("Import Pi-hole's table relating adlist entries to groups"),
                          v.metadata({ examples: [true] }),
                        ),
                        domainlist: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description("Import Pi-hole's domainlist table"),
                          v.metadata({ examples: [true] }),
                        ),
                        domainlist_by_group: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            "Import Pi-hole's table relating domainlist entries to groups",
                          ),
                          v.metadata({ examples: [true] }),
                        ),
                        client: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description("Import Pi-hole's client table"),
                          v.metadata({ examples: [true] }),
                        ),
                        client_by_group: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description("Import Pi-hole's table relating client entries to groups"),
                          v.metadata({ examples: [true] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            ),
            v.description(
              'A JSON object of files to import. If omitted, all files will be imported.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
