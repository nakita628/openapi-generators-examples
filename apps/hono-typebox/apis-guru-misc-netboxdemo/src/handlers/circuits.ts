import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CircuitTypeSchema,
  ProviderSchema,
  WritableCircuitSchema,
  WritableCircuitTerminationSchema,
} from '../components'

export const circuitsHandler = new Hono()
  .get(
    '/circuits/circuit-terminations/',
    tbValidator(
      'query',
      Type.Object({
        term_side: Type.Optional(Type.String()),
        port_speed: Type.Optional(Type.String()),
        upstream_speed: Type.Optional(Type.String()),
        xconnect_id: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        circuit_id: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
        site: Type.Optional(Type.String()),
        term_side__n: Type.Optional(Type.String()),
        port_speed__n: Type.Optional(Type.String()),
        port_speed__lte: Type.Optional(Type.String()),
        port_speed__lt: Type.Optional(Type.String()),
        port_speed__gte: Type.Optional(Type.String()),
        port_speed__gt: Type.Optional(Type.String()),
        upstream_speed__n: Type.Optional(Type.String()),
        upstream_speed__lte: Type.Optional(Type.String()),
        upstream_speed__lt: Type.Optional(Type.String()),
        upstream_speed__gte: Type.Optional(Type.String()),
        upstream_speed__gt: Type.Optional(Type.String()),
        xconnect_id__n: Type.Optional(Type.String()),
        xconnect_id__ic: Type.Optional(Type.String()),
        xconnect_id__nic: Type.Optional(Type.String()),
        xconnect_id__iew: Type.Optional(Type.String()),
        xconnect_id__niew: Type.Optional(Type.String()),
        xconnect_id__isw: Type.Optional(Type.String()),
        xconnect_id__nisw: Type.Optional(Type.String()),
        xconnect_id__ie: Type.Optional(Type.String()),
        xconnect_id__nie: Type.Optional(Type.String()),
        circuit_id__n: Type.Optional(Type.String()),
        site_id__n: Type.Optional(Type.String()),
        site__n: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/circuits/circuit-terminations/',
    tbValidator('json', WritableCircuitTerminationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/circuit-terminations/:id/',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/circuits/circuit-terminations/:id/',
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
    tbValidator('json', WritableCircuitTerminationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/circuits/circuit-terminations/:id/',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/circuits/circuit-terminations/:id/',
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
    tbValidator('json', WritableCircuitTerminationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/circuit-types/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        slug: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        name__n: Type.Optional(Type.String()),
        name__ic: Type.Optional(Type.String()),
        name__nic: Type.Optional(Type.String()),
        name__iew: Type.Optional(Type.String()),
        name__niew: Type.Optional(Type.String()),
        name__isw: Type.Optional(Type.String()),
        name__nisw: Type.Optional(Type.String()),
        name__ie: Type.Optional(Type.String()),
        name__nie: Type.Optional(Type.String()),
        slug__n: Type.Optional(Type.String()),
        slug__ic: Type.Optional(Type.String()),
        slug__nic: Type.Optional(Type.String()),
        slug__iew: Type.Optional(Type.String()),
        slug__niew: Type.Optional(Type.String()),
        slug__isw: Type.Optional(Type.String()),
        slug__nisw: Type.Optional(Type.String()),
        slug__ie: Type.Optional(Type.String()),
        slug__nie: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/circuits/circuit-types/', tbValidator('json', CircuitTypeSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/circuits/circuit-types/:id/',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/circuits/circuit-types/:id/',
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
    tbValidator('json', CircuitTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/circuits/circuit-types/:id/',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/circuits/circuit-types/:id/',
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
    tbValidator('json', CircuitTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/circuits/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        cid: Type.Optional(Type.String()),
        install_date: Type.Optional(Type.String()),
        commit_rate: Type.Optional(Type.String()),
        tenant_group_id: Type.Optional(Type.String()),
        tenant_group: Type.Optional(Type.String()),
        tenant_id: Type.Optional(Type.String()),
        tenant: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        created__gte: Type.Optional(Type.String()),
        created__lte: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        last_updated__gte: Type.Optional(Type.String()),
        last_updated__lte: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        provider_id: Type.Optional(Type.String()),
        provider: Type.Optional(Type.String()),
        type_id: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
        site: Type.Optional(Type.String()),
        region_id: Type.Optional(Type.String()),
        region: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        cid__n: Type.Optional(Type.String()),
        cid__ic: Type.Optional(Type.String()),
        cid__nic: Type.Optional(Type.String()),
        cid__iew: Type.Optional(Type.String()),
        cid__niew: Type.Optional(Type.String()),
        cid__isw: Type.Optional(Type.String()),
        cid__nisw: Type.Optional(Type.String()),
        cid__ie: Type.Optional(Type.String()),
        cid__nie: Type.Optional(Type.String()),
        install_date__n: Type.Optional(Type.String()),
        install_date__lte: Type.Optional(Type.String()),
        install_date__lt: Type.Optional(Type.String()),
        install_date__gte: Type.Optional(Type.String()),
        install_date__gt: Type.Optional(Type.String()),
        commit_rate__n: Type.Optional(Type.String()),
        commit_rate__lte: Type.Optional(Type.String()),
        commit_rate__lt: Type.Optional(Type.String()),
        commit_rate__gte: Type.Optional(Type.String()),
        commit_rate__gt: Type.Optional(Type.String()),
        tenant_group_id__n: Type.Optional(Type.String()),
        tenant_group__n: Type.Optional(Type.String()),
        tenant_id__n: Type.Optional(Type.String()),
        tenant__n: Type.Optional(Type.String()),
        provider_id__n: Type.Optional(Type.String()),
        provider__n: Type.Optional(Type.String()),
        type_id__n: Type.Optional(Type.String()),
        type__n: Type.Optional(Type.String()),
        status__n: Type.Optional(Type.String()),
        site_id__n: Type.Optional(Type.String()),
        site__n: Type.Optional(Type.String()),
        region_id__n: Type.Optional(Type.String()),
        region__n: Type.Optional(Type.String()),
        tag__n: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/circuits/circuits/', tbValidator('json', WritableCircuitSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/circuits/circuits/:id/',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/circuits/circuits/:id/',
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
    tbValidator('json', WritableCircuitSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/circuits/circuits/:id/',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/circuits/circuits/:id/',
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
    tbValidator('json', WritableCircuitSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/providers/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        slug: Type.Optional(Type.String()),
        asn: Type.Optional(Type.String()),
        account: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        created__gte: Type.Optional(Type.String()),
        created__lte: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        last_updated__gte: Type.Optional(Type.String()),
        last_updated__lte: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        region_id: Type.Optional(Type.String()),
        region: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
        site: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        name__n: Type.Optional(Type.String()),
        name__ic: Type.Optional(Type.String()),
        name__nic: Type.Optional(Type.String()),
        name__iew: Type.Optional(Type.String()),
        name__niew: Type.Optional(Type.String()),
        name__isw: Type.Optional(Type.String()),
        name__nisw: Type.Optional(Type.String()),
        name__ie: Type.Optional(Type.String()),
        name__nie: Type.Optional(Type.String()),
        slug__n: Type.Optional(Type.String()),
        slug__ic: Type.Optional(Type.String()),
        slug__nic: Type.Optional(Type.String()),
        slug__iew: Type.Optional(Type.String()),
        slug__niew: Type.Optional(Type.String()),
        slug__isw: Type.Optional(Type.String()),
        slug__nisw: Type.Optional(Type.String()),
        slug__ie: Type.Optional(Type.String()),
        slug__nie: Type.Optional(Type.String()),
        asn__n: Type.Optional(Type.String()),
        asn__lte: Type.Optional(Type.String()),
        asn__lt: Type.Optional(Type.String()),
        asn__gte: Type.Optional(Type.String()),
        asn__gt: Type.Optional(Type.String()),
        account__n: Type.Optional(Type.String()),
        account__ic: Type.Optional(Type.String()),
        account__nic: Type.Optional(Type.String()),
        account__iew: Type.Optional(Type.String()),
        account__niew: Type.Optional(Type.String()),
        account__isw: Type.Optional(Type.String()),
        account__nisw: Type.Optional(Type.String()),
        account__ie: Type.Optional(Type.String()),
        account__nie: Type.Optional(Type.String()),
        region_id__n: Type.Optional(Type.String()),
        region__n: Type.Optional(Type.String()),
        site_id__n: Type.Optional(Type.String()),
        site__n: Type.Optional(Type.String()),
        tag__n: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/circuits/providers/', tbValidator('json', ProviderSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/circuits/providers/:id/',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/circuits/providers/:id/',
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
    tbValidator('json', ProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/circuits/providers/:id/',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/circuits/providers/:id/',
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
    tbValidator('json', ProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/providers/:id/graphs/',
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
    (c) => { throw new Error('Not implemented') },
  )
