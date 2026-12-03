import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CircuitTypeSchema,
  WritableCircuitSchema,
  WritableCircuitTerminationSchema,
  WritableProviderSchema,
  WritableProviderNetworkSchema,
} from '../components'

export const circuitsHandler = new Hono()
  .get(
    '/circuits/circuit-terminations/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        term_side: z.string().exactOptional(),
        port_speed: z.string().exactOptional(),
        upstream_speed: z.string().exactOptional(),
        xconnect_id: z.string().exactOptional(),
        description: z.string().exactOptional(),
        cable_end: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        cabled: z.string().exactOptional(),
        occupied: z.string().exactOptional(),
        circuit_id: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        provider_network_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        term_side__n: z.string().exactOptional(),
        port_speed__n: z.string().exactOptional(),
        port_speed__lte: z.string().exactOptional(),
        port_speed__lt: z.string().exactOptional(),
        port_speed__gte: z.string().exactOptional(),
        port_speed__gt: z.string().exactOptional(),
        upstream_speed__n: z.string().exactOptional(),
        upstream_speed__lte: z.string().exactOptional(),
        upstream_speed__lt: z.string().exactOptional(),
        upstream_speed__gte: z.string().exactOptional(),
        upstream_speed__gt: z.string().exactOptional(),
        xconnect_id__n: z.string().exactOptional(),
        xconnect_id__ic: z.string().exactOptional(),
        xconnect_id__nic: z.string().exactOptional(),
        xconnect_id__iew: z.string().exactOptional(),
        xconnect_id__niew: z.string().exactOptional(),
        xconnect_id__isw: z.string().exactOptional(),
        xconnect_id__nisw: z.string().exactOptional(),
        xconnect_id__ie: z.string().exactOptional(),
        xconnect_id__nie: z.string().exactOptional(),
        xconnect_id__empty: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        cable_end__n: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        circuit_id__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        provider_network_id__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/circuits/circuit-terminations/',
    sValidator('json', WritableCircuitTerminationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/circuits/circuit-terminations/',
    sValidator('json', WritableCircuitTerminationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/circuits/circuit-terminations/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/circuits/circuit-terminations/',
    sValidator('json', WritableCircuitTerminationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/circuit-terminations/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/circuits/circuit-terminations/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableCircuitTerminationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/circuits/circuit-terminations/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/circuits/circuit-terminations/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableCircuitTerminationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/circuit-terminations/:id/paths/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/circuit-types/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        slug__empty: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/circuits/circuit-types/', sValidator('json', CircuitTypeSchema), (c) => { throw new Error('Not implemented') })
  .post('/circuits/circuit-types/', sValidator('json', CircuitTypeSchema), (c) => { throw new Error('Not implemented') })
  .delete('/circuits/circuit-types/', (c) => { throw new Error('Not implemented') })
  .patch('/circuits/circuit-types/', sValidator('json', CircuitTypeSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/circuits/circuit-types/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/circuits/circuit-types/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', CircuitTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/circuits/circuit-types/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/circuits/circuit-types/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', CircuitTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/circuits/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        cid: z.string().exactOptional(),
        description: z.string().exactOptional(),
        install_date: z.string().exactOptional(),
        termination_date: z.string().exactOptional(),
        commit_rate: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        contact: z.string().exactOptional(),
        contact_role: z.string().exactOptional(),
        contact_group: z.string().exactOptional(),
        provider_id: z.string().exactOptional(),
        provider: z.string().exactOptional(),
        provider_network_id: z.string().exactOptional(),
        type_id: z.string().exactOptional(),
        type: z.string().exactOptional(),
        status: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        cid__n: z.string().exactOptional(),
        cid__ic: z.string().exactOptional(),
        cid__nic: z.string().exactOptional(),
        cid__iew: z.string().exactOptional(),
        cid__niew: z.string().exactOptional(),
        cid__isw: z.string().exactOptional(),
        cid__nisw: z.string().exactOptional(),
        cid__ie: z.string().exactOptional(),
        cid__nie: z.string().exactOptional(),
        cid__empty: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        install_date__n: z.string().exactOptional(),
        install_date__lte: z.string().exactOptional(),
        install_date__lt: z.string().exactOptional(),
        install_date__gte: z.string().exactOptional(),
        install_date__gt: z.string().exactOptional(),
        termination_date__n: z.string().exactOptional(),
        termination_date__lte: z.string().exactOptional(),
        termination_date__lt: z.string().exactOptional(),
        termination_date__gte: z.string().exactOptional(),
        termination_date__gt: z.string().exactOptional(),
        commit_rate__n: z.string().exactOptional(),
        commit_rate__lte: z.string().exactOptional(),
        commit_rate__lt: z.string().exactOptional(),
        commit_rate__gte: z.string().exactOptional(),
        commit_rate__gt: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        contact__n: z.string().exactOptional(),
        contact_role__n: z.string().exactOptional(),
        contact_group__n: z.string().exactOptional(),
        provider_id__n: z.string().exactOptional(),
        provider__n: z.string().exactOptional(),
        provider_network_id__n: z.string().exactOptional(),
        type_id__n: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/circuits/circuits/', sValidator('json', WritableCircuitSchema), (c) => { throw new Error('Not implemented') })
  .post('/circuits/circuits/', sValidator('json', WritableCircuitSchema), (c) => { throw new Error('Not implemented') })
  .delete('/circuits/circuits/', (c) => { throw new Error('Not implemented') })
  .patch('/circuits/circuits/', sValidator('json', WritableCircuitSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/circuits/circuits/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/circuits/circuits/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableCircuitSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/circuits/circuits/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/circuits/circuits/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableCircuitSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/provider-networks/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        service_id: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        provider_id: z.string().exactOptional(),
        provider: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        service_id__n: z.string().exactOptional(),
        service_id__ic: z.string().exactOptional(),
        service_id__nic: z.string().exactOptional(),
        service_id__iew: z.string().exactOptional(),
        service_id__niew: z.string().exactOptional(),
        service_id__isw: z.string().exactOptional(),
        service_id__nisw: z.string().exactOptional(),
        service_id__ie: z.string().exactOptional(),
        service_id__nie: z.string().exactOptional(),
        service_id__empty: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        provider_id__n: z.string().exactOptional(),
        provider__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/circuits/provider-networks/', sValidator('json', WritableProviderNetworkSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/circuits/provider-networks/',
    sValidator('json', WritableProviderNetworkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/circuits/provider-networks/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/circuits/provider-networks/',
    sValidator('json', WritableProviderNetworkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/provider-networks/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/circuits/provider-networks/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableProviderNetworkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/circuits/provider-networks/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/circuits/provider-networks/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableProviderNetworkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/providers/',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        account: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        contact: z.string().exactOptional(),
        contact_role: z.string().exactOptional(),
        contact_group: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        asn_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        slug__empty: z.string().exactOptional(),
        account__n: z.string().exactOptional(),
        account__ic: z.string().exactOptional(),
        account__nic: z.string().exactOptional(),
        account__iew: z.string().exactOptional(),
        account__niew: z.string().exactOptional(),
        account__isw: z.string().exactOptional(),
        account__nisw: z.string().exactOptional(),
        account__ie: z.string().exactOptional(),
        account__nie: z.string().exactOptional(),
        account__empty: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        contact__n: z.string().exactOptional(),
        contact_role__n: z.string().exactOptional(),
        contact_group__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        asn_id__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/circuits/providers/', sValidator('json', WritableProviderSchema), (c) => { throw new Error('Not implemented') })
  .post('/circuits/providers/', sValidator('json', WritableProviderSchema), (c) => { throw new Error('Not implemented') })
  .delete('/circuits/providers/', (c) => { throw new Error('Not implemented') })
  .patch('/circuits/providers/', sValidator('json', WritableProviderSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/circuits/providers/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/circuits/providers/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/circuits/providers/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/circuits/providers/:id/',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', WritableProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
