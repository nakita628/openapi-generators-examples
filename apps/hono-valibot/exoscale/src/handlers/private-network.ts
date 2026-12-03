import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { LabelsSchema, PrivateNetworkOptionsSchema, InstanceSchema } from '../components'

export const privateNetworkHandler = new Hono()
  .put(
    '/private-network/:id:attach',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        ip: v.optional(
          v.pipe(
            v.pipe(v.string(), v.ipv4()),
            v.description('Static IP address lease for the corresponding network interface'),
          ),
        ),
        instance: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Instance ID'),
              ),
            }),
          ),
          v.description('Compute instance'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/private-network/:id:update-ip',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          ip: v.pipe(
            v.pipe(v.string(), v.ipv4()),
            v.description('Static IP address lease for the corresponding network interface'),
          ),
          instance: v.object({
            id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Instance ID'),
            ),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/private-network', (c) => { throw new Error('Not implemented') })
  .post(
    '/private-network',
    sValidator(
      'json',
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Private Network name'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Private Network description'),
          ),
        ),
        netmask: v.optional(
          v.pipe(v.pipe(v.string(), v.ipv4()), v.description('Private Network netmask')),
        ),
        'start-ip': v.optional(
          v.pipe(v.pipe(v.string(), v.ipv4()), v.description('Private Network start IP address')),
        ),
        'end-ip': v.optional(
          v.pipe(v.pipe(v.string(), v.ipv4()), v.description('Private Network end IP address')),
        ),
        labels: v.optional(v.pipe(LabelsSchema, v.description('Resource labels'))),
        options: v.optional(v.pipe(PrivateNetworkOptionsSchema, v.description('DHCP options'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/private-network/:id:detach',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({ instance: v.pipe(InstanceSchema, v.description('Compute instance')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/private-network/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/private-network/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Private Network name'),
          ),
          description: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Private Network description'),
          ),
          netmask: v.pipe(v.pipe(v.string(), v.ipv4()), v.description('Private Network netmask')),
          'start-ip': v.pipe(
            v.pipe(v.string(), v.ipv4()),
            v.description('Private Network start IP address'),
          ),
          'end-ip': v.pipe(
            v.pipe(v.string(), v.ipv4()),
            v.description('Private Network end IP address'),
          ),
          labels: v.pipe(LabelsSchema, v.description('Resource labels')),
          options: v.pipe(PrivateNetworkOptionsSchema, v.description('DHCP options')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/private-network/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/private-network/:id/:field',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        field: v.literal('labels'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
