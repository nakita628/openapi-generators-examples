import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  FHRPGroupSchema,
  PrefixLengthSchema,
  RIRSchema,
  RoleSchema,
  VLANGroupSchema,
  WritableASNSchema,
  WritableAggregateSchema,
  WritableAvailableIPSchema,
  WritableCreateAvailableVLANSchema,
  WritableFHRPGroupAssignmentSchema,
  WritableIPAddressSchema,
  WritableIPRangeSchema,
  WritableL2VPNSchema,
  WritableL2VPNTerminationSchema,
  WritablePrefixSchema,
  WritableRouteTargetSchema,
  WritableServiceSchema,
  WritableServiceTemplateSchema,
  WritableVLANSchema,
  WritableVRFSchema,
} from '../components'

export const ipamHandler = new Hono()
  .get(
    '/ipam/aggregates/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        date_added: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        tenant_group_id: Type.Optional(Type.String()),
        tenant_group: Type.Optional(Type.String()),
        tenant_id: Type.Optional(Type.String()),
        tenant: Type.Optional(Type.String()),
        family: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        prefix: Type.Optional(Type.String()),
        rir_id: Type.Optional(Type.String()),
        rir: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        date_added__n: Type.Optional(Type.String()),
        date_added__lte: Type.Optional(Type.String()),
        date_added__lt: Type.Optional(Type.String()),
        date_added__gte: Type.Optional(Type.String()),
        date_added__gt: Type.Optional(Type.String()),
        description__n: Type.Optional(Type.String()),
        description__ic: Type.Optional(Type.String()),
        description__nic: Type.Optional(Type.String()),
        description__iew: Type.Optional(Type.String()),
        description__niew: Type.Optional(Type.String()),
        description__isw: Type.Optional(Type.String()),
        description__nisw: Type.Optional(Type.String()),
        description__ie: Type.Optional(Type.String()),
        description__nie: Type.Optional(Type.String()),
        description__empty: Type.Optional(Type.String()),
        created__n: Type.Optional(Type.String()),
        created__lte: Type.Optional(Type.String()),
        created__lt: Type.Optional(Type.String()),
        created__gte: Type.Optional(Type.String()),
        created__gt: Type.Optional(Type.String()),
        last_updated__n: Type.Optional(Type.String()),
        last_updated__lte: Type.Optional(Type.String()),
        last_updated__lt: Type.Optional(Type.String()),
        last_updated__gte: Type.Optional(Type.String()),
        last_updated__gt: Type.Optional(Type.String()),
        tag__n: Type.Optional(Type.String()),
        tenant_group_id__n: Type.Optional(Type.String()),
        tenant_group__n: Type.Optional(Type.String()),
        tenant_id__n: Type.Optional(Type.String()),
        tenant__n: Type.Optional(Type.String()),
        rir_id__n: Type.Optional(Type.String()),
        rir__n: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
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
  .put('/ipam/aggregates/', tbValidator('json', WritableAggregateSchema), (c) => { throw new Error('Not implemented') })
  .post('/ipam/aggregates/', tbValidator('json', WritableAggregateSchema), (c) => { throw new Error('Not implemented') })
  .delete('/ipam/aggregates/', (c) => { throw new Error('Not implemented') })
  .patch('/ipam/aggregates/', tbValidator('json', WritableAggregateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/ipam/aggregates/:id/',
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
    '/ipam/aggregates/:id/',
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
    tbValidator('json', WritableAggregateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/aggregates/:id/',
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
    '/ipam/aggregates/:id/',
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
    tbValidator('json', WritableAggregateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/asns/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        asn: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        tenant_group_id: Type.Optional(Type.String()),
        tenant_group: Type.Optional(Type.String()),
        tenant_id: Type.Optional(Type.String()),
        tenant: Type.Optional(Type.String()),
        rir_id: Type.Optional(Type.String()),
        rir: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
        site: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        asn__n: Type.Optional(Type.String()),
        asn__lte: Type.Optional(Type.String()),
        asn__lt: Type.Optional(Type.String()),
        asn__gte: Type.Optional(Type.String()),
        asn__gt: Type.Optional(Type.String()),
        description__n: Type.Optional(Type.String()),
        description__ic: Type.Optional(Type.String()),
        description__nic: Type.Optional(Type.String()),
        description__iew: Type.Optional(Type.String()),
        description__niew: Type.Optional(Type.String()),
        description__isw: Type.Optional(Type.String()),
        description__nisw: Type.Optional(Type.String()),
        description__ie: Type.Optional(Type.String()),
        description__nie: Type.Optional(Type.String()),
        description__empty: Type.Optional(Type.String()),
        created__n: Type.Optional(Type.String()),
        created__lte: Type.Optional(Type.String()),
        created__lt: Type.Optional(Type.String()),
        created__gte: Type.Optional(Type.String()),
        created__gt: Type.Optional(Type.String()),
        last_updated__n: Type.Optional(Type.String()),
        last_updated__lte: Type.Optional(Type.String()),
        last_updated__lt: Type.Optional(Type.String()),
        last_updated__gte: Type.Optional(Type.String()),
        last_updated__gt: Type.Optional(Type.String()),
        tag__n: Type.Optional(Type.String()),
        tenant_group_id__n: Type.Optional(Type.String()),
        tenant_group__n: Type.Optional(Type.String()),
        tenant_id__n: Type.Optional(Type.String()),
        tenant__n: Type.Optional(Type.String()),
        rir_id__n: Type.Optional(Type.String()),
        rir__n: Type.Optional(Type.String()),
        site_id__n: Type.Optional(Type.String()),
        site__n: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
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
  .put('/ipam/asns/', tbValidator('json', WritableASNSchema), (c) => { throw new Error('Not implemented') })
  .post('/ipam/asns/', tbValidator('json', WritableASNSchema), (c) => { throw new Error('Not implemented') })
  .delete('/ipam/asns/', (c) => { throw new Error('Not implemented') })
  .patch('/ipam/asns/', tbValidator('json', WritableASNSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/ipam/asns/:id/',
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
    '/ipam/asns/:id/',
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
    tbValidator('json', WritableASNSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/asns/:id/',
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
    '/ipam/asns/:id/',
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
    tbValidator('json', WritableASNSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/fhrp-group-assignments/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        group_id: Type.Optional(Type.String()),
        interface_type: Type.Optional(Type.String()),
        interface_id: Type.Optional(Type.String()),
        priority: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        device: Type.Optional(Type.String()),
        device_id: Type.Optional(Type.String()),
        virtual_machine: Type.Optional(Type.String()),
        virtual_machine_id: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        group_id__n: Type.Optional(Type.String()),
        interface_type__n: Type.Optional(Type.String()),
        interface_id__n: Type.Optional(Type.String()),
        interface_id__lte: Type.Optional(Type.String()),
        interface_id__lt: Type.Optional(Type.String()),
        interface_id__gte: Type.Optional(Type.String()),
        interface_id__gt: Type.Optional(Type.String()),
        priority__n: Type.Optional(Type.String()),
        priority__lte: Type.Optional(Type.String()),
        priority__lt: Type.Optional(Type.String()),
        priority__gte: Type.Optional(Type.String()),
        priority__gt: Type.Optional(Type.String()),
        created__n: Type.Optional(Type.String()),
        created__lte: Type.Optional(Type.String()),
        created__lt: Type.Optional(Type.String()),
        created__gte: Type.Optional(Type.String()),
        created__gt: Type.Optional(Type.String()),
        last_updated__n: Type.Optional(Type.String()),
        last_updated__lte: Type.Optional(Type.String()),
        last_updated__lt: Type.Optional(Type.String()),
        last_updated__gte: Type.Optional(Type.String()),
        last_updated__gt: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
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
  .put(
    '/ipam/fhrp-group-assignments/',
    tbValidator('json', WritableFHRPGroupAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipam/fhrp-group-assignments/',
    tbValidator('json', WritableFHRPGroupAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/ipam/fhrp-group-assignments/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/ipam/fhrp-group-assignments/',
    tbValidator('json', WritableFHRPGroupAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/fhrp-group-assignments/:id/',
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
    '/ipam/fhrp-group-assignments/:id/',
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
    tbValidator('json', WritableFHRPGroupAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/fhrp-group-assignments/:id/',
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
    '/ipam/fhrp-group-assignments/:id/',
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
    tbValidator('json', WritableFHRPGroupAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/fhrp-groups/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        group_id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        auth_key: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        protocol: Type.Optional(Type.String()),
        auth_type: Type.Optional(Type.String()),
        related_ip: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        group_id__n: Type.Optional(Type.String()),
        group_id__lte: Type.Optional(Type.String()),
        group_id__lt: Type.Optional(Type.String()),
        group_id__gte: Type.Optional(Type.String()),
        group_id__gt: Type.Optional(Type.String()),
        name__n: Type.Optional(Type.String()),
        name__ic: Type.Optional(Type.String()),
        name__nic: Type.Optional(Type.String()),
        name__iew: Type.Optional(Type.String()),
        name__niew: Type.Optional(Type.String()),
        name__isw: Type.Optional(Type.String()),
        name__nisw: Type.Optional(Type.String()),
        name__ie: Type.Optional(Type.String()),
        name__nie: Type.Optional(Type.String()),
        name__empty: Type.Optional(Type.String()),
        auth_key__n: Type.Optional(Type.String()),
        auth_key__ic: Type.Optional(Type.String()),
        auth_key__nic: Type.Optional(Type.String()),
        auth_key__iew: Type.Optional(Type.String()),
        auth_key__niew: Type.Optional(Type.String()),
        auth_key__isw: Type.Optional(Type.String()),
        auth_key__nisw: Type.Optional(Type.String()),
        auth_key__ie: Type.Optional(Type.String()),
        auth_key__nie: Type.Optional(Type.String()),
        auth_key__empty: Type.Optional(Type.String()),
        created__n: Type.Optional(Type.String()),
        created__lte: Type.Optional(Type.String()),
        created__lt: Type.Optional(Type.String()),
        created__gte: Type.Optional(Type.String()),
        created__gt: Type.Optional(Type.String()),
        last_updated__n: Type.Optional(Type.String()),
        last_updated__lte: Type.Optional(Type.String()),
        last_updated__lt: Type.Optional(Type.String()),
        last_updated__gte: Type.Optional(Type.String()),
        last_updated__gt: Type.Optional(Type.String()),
        tag__n: Type.Optional(Type.String()),
        protocol__n: Type.Optional(Type.String()),
        auth_type__n: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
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
  .put('/ipam/fhrp-groups/', tbValidator('json', FHRPGroupSchema), (c) => { throw new Error('Not implemented') })
  .post('/ipam/fhrp-groups/', tbValidator('json', FHRPGroupSchema), (c) => { throw new Error('Not implemented') })
  .delete('/ipam/fhrp-groups/', (c) => { throw new Error('Not implemented') })
  .patch('/ipam/fhrp-groups/', tbValidator('json', FHRPGroupSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/ipam/fhrp-groups/:id/',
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
    '/ipam/fhrp-groups/:id/',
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
    tbValidator('json', FHRPGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/fhrp-groups/:id/',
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
    '/ipam/fhrp-groups/:id/',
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
    tbValidator('json', FHRPGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/ip-addresses/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        dns_name: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        tenant_group_id: Type.Optional(Type.String()),
        tenant_group: Type.Optional(Type.String()),
        tenant_id: Type.Optional(Type.String()),
        tenant: Type.Optional(Type.String()),
        family: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        parent: Type.Optional(Type.String()),
        address: Type.Optional(Type.String()),
        mask_length: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        vrf_id: Type.Optional(Type.String()),
        vrf: Type.Optional(Type.String()),
        present_in_vrf_id: Type.Optional(Type.String()),
        present_in_vrf: Type.Optional(Type.String()),
        device: Type.Optional(Type.String()),
        device_id: Type.Optional(Type.String()),
        virtual_machine: Type.Optional(Type.String()),
        virtual_machine_id: Type.Optional(Type.String()),
        interface: Type.Optional(Type.String()),
        interface_id: Type.Optional(Type.String()),
        vminterface: Type.Optional(Type.String()),
        vminterface_id: Type.Optional(Type.String()),
        fhrpgroup_id: Type.Optional(Type.String()),
        assigned_to_interface: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        role: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        dns_name__n: Type.Optional(Type.String()),
        dns_name__ic: Type.Optional(Type.String()),
        dns_name__nic: Type.Optional(Type.String()),
        dns_name__iew: Type.Optional(Type.String()),
        dns_name__niew: Type.Optional(Type.String()),
        dns_name__isw: Type.Optional(Type.String()),
        dns_name__nisw: Type.Optional(Type.String()),
        dns_name__ie: Type.Optional(Type.String()),
        dns_name__nie: Type.Optional(Type.String()),
        dns_name__empty: Type.Optional(Type.String()),
        description__n: Type.Optional(Type.String()),
        description__ic: Type.Optional(Type.String()),
        description__nic: Type.Optional(Type.String()),
        description__iew: Type.Optional(Type.String()),
        description__niew: Type.Optional(Type.String()),
        description__isw: Type.Optional(Type.String()),
        description__nisw: Type.Optional(Type.String()),
        description__ie: Type.Optional(Type.String()),
        description__nie: Type.Optional(Type.String()),
        description__empty: Type.Optional(Type.String()),
        created__n: Type.Optional(Type.String()),
        created__lte: Type.Optional(Type.String()),
        created__lt: Type.Optional(Type.String()),
        created__gte: Type.Optional(Type.String()),
        created__gt: Type.Optional(Type.String()),
        last_updated__n: Type.Optional(Type.String()),
        last_updated__lte: Type.Optional(Type.String()),
        last_updated__lt: Type.Optional(Type.String()),
        last_updated__gte: Type.Optional(Type.String()),
        last_updated__gt: Type.Optional(Type.String()),
        tag__n: Type.Optional(Type.String()),
        tenant_group_id__n: Type.Optional(Type.String()),
        tenant_group__n: Type.Optional(Type.String()),
        tenant_id__n: Type.Optional(Type.String()),
        tenant__n: Type.Optional(Type.String()),
        vrf_id__n: Type.Optional(Type.String()),
        vrf__n: Type.Optional(Type.String()),
        interface__n: Type.Optional(Type.String()),
        interface_id__n: Type.Optional(Type.String()),
        vminterface__n: Type.Optional(Type.String()),
        vminterface_id__n: Type.Optional(Type.String()),
        fhrpgroup_id__n: Type.Optional(Type.String()),
        status__n: Type.Optional(Type.String()),
        role__n: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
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
  .put('/ipam/ip-addresses/', tbValidator('json', WritableIPAddressSchema), (c) => { throw new Error('Not implemented') })
  .post('/ipam/ip-addresses/', tbValidator('json', WritableIPAddressSchema), (c) => { throw new Error('Not implemented') })
  .delete('/ipam/ip-addresses/', (c) => { throw new Error('Not implemented') })
  .patch('/ipam/ip-addresses/', tbValidator('json', WritableIPAddressSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/ipam/ip-addresses/:id/',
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
    '/ipam/ip-addresses/:id/',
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
    tbValidator('json', WritableIPAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/ip-addresses/:id/',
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
    '/ipam/ip-addresses/:id/',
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
    tbValidator('json', WritableIPAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/ip-ranges/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        tenant_group_id: Type.Optional(Type.String()),
        tenant_group: Type.Optional(Type.String()),
        tenant_id: Type.Optional(Type.String()),
        tenant: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        family: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start_address: Type.Optional(Type.String()),
        end_address: Type.Optional(Type.String()),
        contains: Type.Optional(Type.String()),
        vrf_id: Type.Optional(Type.String()),
        vrf: Type.Optional(Type.String()),
        role_id: Type.Optional(Type.String()),
        role: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        description__n: Type.Optional(Type.String()),
        description__ic: Type.Optional(Type.String()),
        description__nic: Type.Optional(Type.String()),
        description__iew: Type.Optional(Type.String()),
        description__niew: Type.Optional(Type.String()),
        description__isw: Type.Optional(Type.String()),
        description__nisw: Type.Optional(Type.String()),
        description__ie: Type.Optional(Type.String()),
        description__nie: Type.Optional(Type.String()),
        description__empty: Type.Optional(Type.String()),
        tenant_group_id__n: Type.Optional(Type.String()),
        tenant_group__n: Type.Optional(Type.String()),
        tenant_id__n: Type.Optional(Type.String()),
        tenant__n: Type.Optional(Type.String()),
        created__n: Type.Optional(Type.String()),
        created__lte: Type.Optional(Type.String()),
        created__lt: Type.Optional(Type.String()),
        created__gte: Type.Optional(Type.String()),
        created__gt: Type.Optional(Type.String()),
        last_updated__n: Type.Optional(Type.String()),
        last_updated__lte: Type.Optional(Type.String()),
        last_updated__lt: Type.Optional(Type.String()),
        last_updated__gte: Type.Optional(Type.String()),
        last_updated__gt: Type.Optional(Type.String()),
        tag__n: Type.Optional(Type.String()),
        vrf_id__n: Type.Optional(Type.String()),
        vrf__n: Type.Optional(Type.String()),
        role_id__n: Type.Optional(Type.String()),
        role__n: Type.Optional(Type.String()),
        status__n: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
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
  .put('/ipam/ip-ranges/', tbValidator('json', WritableIPRangeSchema), (c) => { throw new Error('Not implemented') })
  .post('/ipam/ip-ranges/', tbValidator('json', WritableIPRangeSchema), (c) => { throw new Error('Not implemented') })
  .delete('/ipam/ip-ranges/', (c) => { throw new Error('Not implemented') })
  .patch('/ipam/ip-ranges/', tbValidator('json', WritableIPRangeSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/ipam/ip-ranges/:id/',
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
    '/ipam/ip-ranges/:id/',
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
    tbValidator('json', WritableIPRangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/ip-ranges/:id/',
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
    '/ipam/ip-ranges/:id/',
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
    tbValidator('json', WritableIPRangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/ip-ranges/:id/available-ips/',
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
  .post(
    '/ipam/ip-ranges/:id/available-ips/',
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
    tbValidator('json', WritableAvailableIPSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/l2vpn-terminations/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        assigned_object_type_id: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        l2vpn_id: Type.Optional(Type.String()),
        l2vpn: Type.Optional(Type.String()),
        region: Type.Optional(Type.String()),
        region_id: Type.Optional(Type.String()),
        site: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
        device: Type.Optional(Type.String()),
        device_id: Type.Optional(Type.String()),
        virtual_machine: Type.Optional(Type.String()),
        virtual_machine_id: Type.Optional(Type.String()),
        interface: Type.Optional(Type.String()),
        interface_id: Type.Optional(Type.String()),
        vminterface: Type.Optional(Type.String()),
        vminterface_id: Type.Optional(Type.String()),
        vlan: Type.Optional(Type.String()),
        vlan_vid: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        vlan_id: Type.Optional(Type.String()),
        assigned_object_type: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        assigned_object_type_id__n: Type.Optional(Type.String()),
        created__n: Type.Optional(Type.String()),
        created__lte: Type.Optional(Type.String()),
        created__lt: Type.Optional(Type.String()),
        created__gte: Type.Optional(Type.String()),
        created__gt: Type.Optional(Type.String()),
        last_updated__n: Type.Optional(Type.String()),
        last_updated__lte: Type.Optional(Type.String()),
        last_updated__lt: Type.Optional(Type.String()),
        last_updated__gte: Type.Optional(Type.String()),
        last_updated__gt: Type.Optional(Type.String()),
        tag__n: Type.Optional(Type.String()),
        l2vpn_id__n: Type.Optional(Type.String()),
        l2vpn__n: Type.Optional(Type.String()),
        device__n: Type.Optional(Type.String()),
        device_id__n: Type.Optional(Type.String()),
        virtual_machine__n: Type.Optional(Type.String()),
        virtual_machine_id__n: Type.Optional(Type.String()),
        interface__n: Type.Optional(Type.String()),
        interface_id__n: Type.Optional(Type.String()),
        vminterface__n: Type.Optional(Type.String()),
        vminterface_id__n: Type.Optional(Type.String()),
        vlan__n: Type.Optional(Type.String()),
        vlan_vid__n: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        vlan_vid__lte: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        vlan_vid__lt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        vlan_vid__gte: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        vlan_vid__gt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        vlan_id__n: Type.Optional(Type.String()),
        assigned_object_type__n: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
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
  .put('/ipam/l2vpn-terminations/', tbValidator('json', WritableL2VPNTerminationSchema), (c) => { throw new Error('Not implemented') })
  .post('/ipam/l2vpn-terminations/', tbValidator('json', WritableL2VPNTerminationSchema), (c) => { throw new Error('Not implemented') })
  .delete('/ipam/l2vpn-terminations/', (c) => { throw new Error('Not implemented') })
  .patch(
    '/ipam/l2vpn-terminations/',
    tbValidator('json', WritableL2VPNTerminationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/l2vpn-terminations/:id/',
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
    '/ipam/l2vpn-terminations/:id/',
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
    tbValidator('json', WritableL2VPNTerminationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/l2vpn-terminations/:id/',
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
    '/ipam/l2vpn-terminations/:id/',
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
    tbValidator('json', WritableL2VPNTerminationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/l2vpns/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        identifier: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        slug: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        tenant_group_id: Type.Optional(Type.String()),
        tenant_group: Type.Optional(Type.String()),
        tenant_id: Type.Optional(Type.String()),
        tenant: Type.Optional(Type.String()),
        import_target_id: Type.Optional(Type.String()),
        import_target: Type.Optional(Type.String()),
        export_target_id: Type.Optional(Type.String()),
        export_target: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        identifier__n: Type.Optional(Type.String()),
        identifier__lte: Type.Optional(Type.String()),
        identifier__lt: Type.Optional(Type.String()),
        identifier__gte: Type.Optional(Type.String()),
        identifier__gt: Type.Optional(Type.String()),
        name__n: Type.Optional(Type.String()),
        name__ic: Type.Optional(Type.String()),
        name__nic: Type.Optional(Type.String()),
        name__iew: Type.Optional(Type.String()),
        name__niew: Type.Optional(Type.String()),
        name__isw: Type.Optional(Type.String()),
        name__nisw: Type.Optional(Type.String()),
        name__ie: Type.Optional(Type.String()),
        name__nie: Type.Optional(Type.String()),
        name__empty: Type.Optional(Type.String()),
        slug__n: Type.Optional(Type.String()),
        slug__ic: Type.Optional(Type.String()),
        slug__nic: Type.Optional(Type.String()),
        slug__iew: Type.Optional(Type.String()),
        slug__niew: Type.Optional(Type.String()),
        slug__isw: Type.Optional(Type.String()),
        slug__nisw: Type.Optional(Type.String()),
        slug__ie: Type.Optional(Type.String()),
        slug__nie: Type.Optional(Type.String()),
        slug__empty: Type.Optional(Type.String()),
        type__n: Type.Optional(Type.String()),
        description__n: Type.Optional(Type.String()),
        description__ic: Type.Optional(Type.String()),
        description__nic: Type.Optional(Type.String()),
        description__iew: Type.Optional(Type.String()),
        description__niew: Type.Optional(Type.String()),
        description__isw: Type.Optional(Type.String()),
        description__nisw: Type.Optional(Type.String()),
        description__ie: Type.Optional(Type.String()),
        description__nie: Type.Optional(Type.String()),
        description__empty: Type.Optional(Type.String()),
        created__n: Type.Optional(Type.String()),
        created__lte: Type.Optional(Type.String()),
        created__lt: Type.Optional(Type.String()),
        created__gte: Type.Optional(Type.String()),
        created__gt: Type.Optional(Type.String()),
        last_updated__n: Type.Optional(Type.String()),
        last_updated__lte: Type.Optional(Type.String()),
        last_updated__lt: Type.Optional(Type.String()),
        last_updated__gte: Type.Optional(Type.String()),
        last_updated__gt: Type.Optional(Type.String()),
        tag__n: Type.Optional(Type.String()),
        tenant_group_id__n: Type.Optional(Type.String()),
        tenant_group__n: Type.Optional(Type.String()),
        tenant_id__n: Type.Optional(Type.String()),
        tenant__n: Type.Optional(Type.String()),
        import_target_id__n: Type.Optional(Type.String()),
        import_target__n: Type.Optional(Type.String()),
        export_target_id__n: Type.Optional(Type.String()),
        export_target__n: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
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
  .put('/ipam/l2vpns/', tbValidator('json', WritableL2VPNSchema), (c) => { throw new Error('Not implemented') })
  .post('/ipam/l2vpns/', tbValidator('json', WritableL2VPNSchema), (c) => { throw new Error('Not implemented') })
  .delete('/ipam/l2vpns/', (c) => { throw new Error('Not implemented') })
  .patch('/ipam/l2vpns/', tbValidator('json', WritableL2VPNSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/ipam/l2vpns/:id/',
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
    '/ipam/l2vpns/:id/',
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
    tbValidator('json', WritableL2VPNSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/l2vpns/:id/',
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
    '/ipam/l2vpns/:id/',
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
    tbValidator('json', WritableL2VPNSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/prefixes/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        is_pool: Type.Optional(Type.String()),
        mark_utilized: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        tenant_group_id: Type.Optional(Type.String()),
        tenant_group: Type.Optional(Type.String()),
        tenant_id: Type.Optional(Type.String()),
        tenant: Type.Optional(Type.String()),
        family: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        prefix: Type.Optional(Type.String()),
        within: Type.Optional(Type.String()),
        within_include: Type.Optional(Type.String()),
        contains: Type.Optional(Type.String()),
        depth: Type.Optional(Type.String()),
        children: Type.Optional(Type.String()),
        mask_length: Type.Optional(Type.String()),
        mask_length__gte: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        mask_length__lte: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        vrf_id: Type.Optional(Type.String()),
        vrf: Type.Optional(Type.String()),
        present_in_vrf_id: Type.Optional(Type.String()),
        present_in_vrf: Type.Optional(Type.String()),
        region_id: Type.Optional(Type.String()),
        region: Type.Optional(Type.String()),
        site_group_id: Type.Optional(Type.String()),
        site_group: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
        site: Type.Optional(Type.String()),
        vlan_id: Type.Optional(Type.String()),
        vlan_vid: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        role_id: Type.Optional(Type.String()),
        role: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        description__n: Type.Optional(Type.String()),
        description__ic: Type.Optional(Type.String()),
        description__nic: Type.Optional(Type.String()),
        description__iew: Type.Optional(Type.String()),
        description__niew: Type.Optional(Type.String()),
        description__isw: Type.Optional(Type.String()),
        description__nisw: Type.Optional(Type.String()),
        description__ie: Type.Optional(Type.String()),
        description__nie: Type.Optional(Type.String()),
        description__empty: Type.Optional(Type.String()),
        created__n: Type.Optional(Type.String()),
        created__lte: Type.Optional(Type.String()),
        created__lt: Type.Optional(Type.String()),
        created__gte: Type.Optional(Type.String()),
        created__gt: Type.Optional(Type.String()),
        last_updated__n: Type.Optional(Type.String()),
        last_updated__lte: Type.Optional(Type.String()),
        last_updated__lt: Type.Optional(Type.String()),
        last_updated__gte: Type.Optional(Type.String()),
        last_updated__gt: Type.Optional(Type.String()),
        tag__n: Type.Optional(Type.String()),
        tenant_group_id__n: Type.Optional(Type.String()),
        tenant_group__n: Type.Optional(Type.String()),
        tenant_id__n: Type.Optional(Type.String()),
        tenant__n: Type.Optional(Type.String()),
        depth__n: Type.Optional(Type.String()),
        depth__lte: Type.Optional(Type.String()),
        depth__lt: Type.Optional(Type.String()),
        depth__gte: Type.Optional(Type.String()),
        depth__gt: Type.Optional(Type.String()),
        children__n: Type.Optional(Type.String()),
        children__lte: Type.Optional(Type.String()),
        children__lt: Type.Optional(Type.String()),
        children__gte: Type.Optional(Type.String()),
        children__gt: Type.Optional(Type.String()),
        vrf_id__n: Type.Optional(Type.String()),
        vrf__n: Type.Optional(Type.String()),
        region_id__n: Type.Optional(Type.String()),
        region__n: Type.Optional(Type.String()),
        site_group_id__n: Type.Optional(Type.String()),
        site_group__n: Type.Optional(Type.String()),
        site_id__n: Type.Optional(Type.String()),
        site__n: Type.Optional(Type.String()),
        vlan_id__n: Type.Optional(Type.String()),
        vlan_vid__n: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        vlan_vid__lte: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        vlan_vid__lt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        vlan_vid__gte: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        vlan_vid__gt: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        role_id__n: Type.Optional(Type.String()),
        role__n: Type.Optional(Type.String()),
        status__n: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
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
  .put('/ipam/prefixes/', tbValidator('json', WritablePrefixSchema), (c) => { throw new Error('Not implemented') })
  .post('/ipam/prefixes/', tbValidator('json', WritablePrefixSchema), (c) => { throw new Error('Not implemented') })
  .delete('/ipam/prefixes/', (c) => { throw new Error('Not implemented') })
  .patch('/ipam/prefixes/', tbValidator('json', WritablePrefixSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/ipam/prefixes/:id/',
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
    '/ipam/prefixes/:id/',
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
    tbValidator('json', WritablePrefixSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/prefixes/:id/',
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
    '/ipam/prefixes/:id/',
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
    tbValidator('json', WritablePrefixSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/prefixes/:id/available-ips/',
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
  .post(
    '/ipam/prefixes/:id/available-ips/',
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
    tbValidator('json', WritableAvailableIPSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/prefixes/:id/available-prefixes/',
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
  .post(
    '/ipam/prefixes/:id/available-prefixes/',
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
    tbValidator('json', PrefixLengthSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/rirs/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        slug: Type.Optional(Type.String()),
        is_private: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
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
        name__empty: Type.Optional(Type.String()),
        slug__n: Type.Optional(Type.String()),
        slug__ic: Type.Optional(Type.String()),
        slug__nic: Type.Optional(Type.String()),
        slug__iew: Type.Optional(Type.String()),
        slug__niew: Type.Optional(Type.String()),
        slug__isw: Type.Optional(Type.String()),
        slug__nisw: Type.Optional(Type.String()),
        slug__ie: Type.Optional(Type.String()),
        slug__nie: Type.Optional(Type.String()),
        slug__empty: Type.Optional(Type.String()),
        description__n: Type.Optional(Type.String()),
        description__ic: Type.Optional(Type.String()),
        description__nic: Type.Optional(Type.String()),
        description__iew: Type.Optional(Type.String()),
        description__niew: Type.Optional(Type.String()),
        description__isw: Type.Optional(Type.String()),
        description__nisw: Type.Optional(Type.String()),
        description__ie: Type.Optional(Type.String()),
        description__nie: Type.Optional(Type.String()),
        description__empty: Type.Optional(Type.String()),
        created__n: Type.Optional(Type.String()),
        created__lte: Type.Optional(Type.String()),
        created__lt: Type.Optional(Type.String()),
        created__gte: Type.Optional(Type.String()),
        created__gt: Type.Optional(Type.String()),
        last_updated__n: Type.Optional(Type.String()),
        last_updated__lte: Type.Optional(Type.String()),
        last_updated__lt: Type.Optional(Type.String()),
        last_updated__gte: Type.Optional(Type.String()),
        last_updated__gt: Type.Optional(Type.String()),
        tag__n: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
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
  .put('/ipam/rirs/', tbValidator('json', RIRSchema), (c) => { throw new Error('Not implemented') })
  .post('/ipam/rirs/', tbValidator('json', RIRSchema), (c) => { throw new Error('Not implemented') })
  .delete('/ipam/rirs/', (c) => { throw new Error('Not implemented') })
  .patch('/ipam/rirs/', tbValidator('json', RIRSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/ipam/rirs/:id/',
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
    '/ipam/rirs/:id/',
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
    tbValidator('json', RIRSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/rirs/:id/',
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
    '/ipam/rirs/:id/',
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
    tbValidator('json', RIRSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/roles/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        slug: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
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
        name__empty: Type.Optional(Type.String()),
        slug__n: Type.Optional(Type.String()),
        slug__ic: Type.Optional(Type.String()),
        slug__nic: Type.Optional(Type.String()),
        slug__iew: Type.Optional(Type.String()),
        slug__niew: Type.Optional(Type.String()),
        slug__isw: Type.Optional(Type.String()),
        slug__nisw: Type.Optional(Type.String()),
        slug__ie: Type.Optional(Type.String()),
        slug__nie: Type.Optional(Type.String()),
        slug__empty: Type.Optional(Type.String()),
        description__n: Type.Optional(Type.String()),
        description__ic: Type.Optional(Type.String()),
        description__nic: Type.Optional(Type.String()),
        description__iew: Type.Optional(Type.String()),
        description__niew: Type.Optional(Type.String()),
        description__isw: Type.Optional(Type.String()),
        description__nisw: Type.Optional(Type.String()),
        description__ie: Type.Optional(Type.String()),
        description__nie: Type.Optional(Type.String()),
        description__empty: Type.Optional(Type.String()),
        created__n: Type.Optional(Type.String()),
        created__lte: Type.Optional(Type.String()),
        created__lt: Type.Optional(Type.String()),
        created__gte: Type.Optional(Type.String()),
        created__gt: Type.Optional(Type.String()),
        last_updated__n: Type.Optional(Type.String()),
        last_updated__lte: Type.Optional(Type.String()),
        last_updated__lt: Type.Optional(Type.String()),
        last_updated__gte: Type.Optional(Type.String()),
        last_updated__gt: Type.Optional(Type.String()),
        tag__n: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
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
  .put('/ipam/roles/', tbValidator('json', RoleSchema), (c) => { throw new Error('Not implemented') })
  .post('/ipam/roles/', tbValidator('json', RoleSchema), (c) => { throw new Error('Not implemented') })
  .delete('/ipam/roles/', (c) => { throw new Error('Not implemented') })
  .patch('/ipam/roles/', tbValidator('json', RoleSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/ipam/roles/:id/',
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
    '/ipam/roles/:id/',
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
    tbValidator('json', RoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/roles/:id/',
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
    '/ipam/roles/:id/',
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
    tbValidator('json', RoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/route-targets/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        tenant_group_id: Type.Optional(Type.String()),
        tenant_group: Type.Optional(Type.String()),
        tenant_id: Type.Optional(Type.String()),
        tenant: Type.Optional(Type.String()),
        importing_vrf_id: Type.Optional(Type.String()),
        importing_vrf: Type.Optional(Type.String()),
        exporting_vrf_id: Type.Optional(Type.String()),
        exporting_vrf: Type.Optional(Type.String()),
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
        name__empty: Type.Optional(Type.String()),
        description__n: Type.Optional(Type.String()),
        description__ic: Type.Optional(Type.String()),
        description__nic: Type.Optional(Type.String()),
        description__iew: Type.Optional(Type.String()),
        description__niew: Type.Optional(Type.String()),
        description__isw: Type.Optional(Type.String()),
        description__nisw: Type.Optional(Type.String()),
        description__ie: Type.Optional(Type.String()),
        description__nie: Type.Optional(Type.String()),
        description__empty: Type.Optional(Type.String()),
        created__n: Type.Optional(Type.String()),
        created__lte: Type.Optional(Type.String()),
        created__lt: Type.Optional(Type.String()),
        created__gte: Type.Optional(Type.String()),
        created__gt: Type.Optional(Type.String()),
        last_updated__n: Type.Optional(Type.String()),
        last_updated__lte: Type.Optional(Type.String()),
        last_updated__lt: Type.Optional(Type.String()),
        last_updated__gte: Type.Optional(Type.String()),
        last_updated__gt: Type.Optional(Type.String()),
        tag__n: Type.Optional(Type.String()),
        tenant_group_id__n: Type.Optional(Type.String()),
        tenant_group__n: Type.Optional(Type.String()),
        tenant_id__n: Type.Optional(Type.String()),
        tenant__n: Type.Optional(Type.String()),
        importing_vrf_id__n: Type.Optional(Type.String()),
        importing_vrf__n: Type.Optional(Type.String()),
        exporting_vrf_id__n: Type.Optional(Type.String()),
        exporting_vrf__n: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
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
  .put('/ipam/route-targets/', tbValidator('json', WritableRouteTargetSchema), (c) => { throw new Error('Not implemented') })
  .post('/ipam/route-targets/', tbValidator('json', WritableRouteTargetSchema), (c) => { throw new Error('Not implemented') })
  .delete('/ipam/route-targets/', (c) => { throw new Error('Not implemented') })
  .patch('/ipam/route-targets/', tbValidator('json', WritableRouteTargetSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/ipam/route-targets/:id/',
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
    '/ipam/route-targets/:id/',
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
    tbValidator('json', WritableRouteTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/route-targets/:id/',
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
    '/ipam/route-targets/:id/',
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
    tbValidator('json', WritableRouteTargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/service-templates/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        protocol: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        port: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
        name__empty: Type.Optional(Type.String()),
        protocol__n: Type.Optional(Type.String()),
        created__n: Type.Optional(Type.String()),
        created__lte: Type.Optional(Type.String()),
        created__lt: Type.Optional(Type.String()),
        created__gte: Type.Optional(Type.String()),
        created__gt: Type.Optional(Type.String()),
        last_updated__n: Type.Optional(Type.String()),
        last_updated__lte: Type.Optional(Type.String()),
        last_updated__lt: Type.Optional(Type.String()),
        last_updated__gte: Type.Optional(Type.String()),
        last_updated__gt: Type.Optional(Type.String()),
        tag__n: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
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
  .put('/ipam/service-templates/', tbValidator('json', WritableServiceTemplateSchema), (c) => { throw new Error('Not implemented') })
  .post('/ipam/service-templates/', tbValidator('json', WritableServiceTemplateSchema), (c) => { throw new Error('Not implemented') })
  .delete('/ipam/service-templates/', (c) => { throw new Error('Not implemented') })
  .patch('/ipam/service-templates/', tbValidator('json', WritableServiceTemplateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/ipam/service-templates/:id/',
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
    '/ipam/service-templates/:id/',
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
    tbValidator('json', WritableServiceTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/service-templates/:id/',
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
    '/ipam/service-templates/:id/',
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
    tbValidator('json', WritableServiceTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/services/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        protocol: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        device_id: Type.Optional(Type.String()),
        device: Type.Optional(Type.String()),
        virtual_machine_id: Type.Optional(Type.String()),
        virtual_machine: Type.Optional(Type.String()),
        ipaddress_id: Type.Optional(Type.String()),
        ipaddress: Type.Optional(Type.String()),
        port: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
        name__empty: Type.Optional(Type.String()),
        protocol__n: Type.Optional(Type.String()),
        description__n: Type.Optional(Type.String()),
        description__ic: Type.Optional(Type.String()),
        description__nic: Type.Optional(Type.String()),
        description__iew: Type.Optional(Type.String()),
        description__niew: Type.Optional(Type.String()),
        description__isw: Type.Optional(Type.String()),
        description__nisw: Type.Optional(Type.String()),
        description__ie: Type.Optional(Type.String()),
        description__nie: Type.Optional(Type.String()),
        description__empty: Type.Optional(Type.String()),
        created__n: Type.Optional(Type.String()),
        created__lte: Type.Optional(Type.String()),
        created__lt: Type.Optional(Type.String()),
        created__gte: Type.Optional(Type.String()),
        created__gt: Type.Optional(Type.String()),
        last_updated__n: Type.Optional(Type.String()),
        last_updated__lte: Type.Optional(Type.String()),
        last_updated__lt: Type.Optional(Type.String()),
        last_updated__gte: Type.Optional(Type.String()),
        last_updated__gt: Type.Optional(Type.String()),
        tag__n: Type.Optional(Type.String()),
        device_id__n: Type.Optional(Type.String()),
        device__n: Type.Optional(Type.String()),
        virtual_machine_id__n: Type.Optional(Type.String()),
        virtual_machine__n: Type.Optional(Type.String()),
        ipaddress_id__n: Type.Optional(Type.String()),
        ipaddress__n: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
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
  .put('/ipam/services/', tbValidator('json', WritableServiceSchema), (c) => { throw new Error('Not implemented') })
  .post('/ipam/services/', tbValidator('json', WritableServiceSchema), (c) => { throw new Error('Not implemented') })
  .delete('/ipam/services/', (c) => { throw new Error('Not implemented') })
  .patch('/ipam/services/', tbValidator('json', WritableServiceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/ipam/services/:id/',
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
    '/ipam/services/:id/',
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
    tbValidator('json', WritableServiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/services/:id/',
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
    '/ipam/services/:id/',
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
    tbValidator('json', WritableServiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/vlan-groups/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        slug: Type.Optional(Type.String()),
        min_vid: Type.Optional(Type.String()),
        max_vid: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        scope_id: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        scope_type: Type.Optional(Type.String()),
        region: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sitegroup: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        site: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        location: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rack: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        clustergroup: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cluster: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
        name__empty: Type.Optional(Type.String()),
        slug__n: Type.Optional(Type.String()),
        slug__ic: Type.Optional(Type.String()),
        slug__nic: Type.Optional(Type.String()),
        slug__iew: Type.Optional(Type.String()),
        slug__niew: Type.Optional(Type.String()),
        slug__isw: Type.Optional(Type.String()),
        slug__nisw: Type.Optional(Type.String()),
        slug__ie: Type.Optional(Type.String()),
        slug__nie: Type.Optional(Type.String()),
        slug__empty: Type.Optional(Type.String()),
        min_vid__n: Type.Optional(Type.String()),
        min_vid__lte: Type.Optional(Type.String()),
        min_vid__lt: Type.Optional(Type.String()),
        min_vid__gte: Type.Optional(Type.String()),
        min_vid__gt: Type.Optional(Type.String()),
        max_vid__n: Type.Optional(Type.String()),
        max_vid__lte: Type.Optional(Type.String()),
        max_vid__lt: Type.Optional(Type.String()),
        max_vid__gte: Type.Optional(Type.String()),
        max_vid__gt: Type.Optional(Type.String()),
        description__n: Type.Optional(Type.String()),
        description__ic: Type.Optional(Type.String()),
        description__nic: Type.Optional(Type.String()),
        description__iew: Type.Optional(Type.String()),
        description__niew: Type.Optional(Type.String()),
        description__isw: Type.Optional(Type.String()),
        description__nisw: Type.Optional(Type.String()),
        description__ie: Type.Optional(Type.String()),
        description__nie: Type.Optional(Type.String()),
        description__empty: Type.Optional(Type.String()),
        scope_id__n: Type.Optional(Type.String()),
        scope_id__lte: Type.Optional(Type.String()),
        scope_id__lt: Type.Optional(Type.String()),
        scope_id__gte: Type.Optional(Type.String()),
        scope_id__gt: Type.Optional(Type.String()),
        created__n: Type.Optional(Type.String()),
        created__lte: Type.Optional(Type.String()),
        created__lt: Type.Optional(Type.String()),
        created__gte: Type.Optional(Type.String()),
        created__gt: Type.Optional(Type.String()),
        last_updated__n: Type.Optional(Type.String()),
        last_updated__lte: Type.Optional(Type.String()),
        last_updated__lt: Type.Optional(Type.String()),
        last_updated__gte: Type.Optional(Type.String()),
        last_updated__gt: Type.Optional(Type.String()),
        tag__n: Type.Optional(Type.String()),
        scope_type__n: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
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
  .put('/ipam/vlan-groups/', tbValidator('json', VLANGroupSchema), (c) => { throw new Error('Not implemented') })
  .post('/ipam/vlan-groups/', tbValidator('json', VLANGroupSchema), (c) => { throw new Error('Not implemented') })
  .delete('/ipam/vlan-groups/', (c) => { throw new Error('Not implemented') })
  .patch('/ipam/vlan-groups/', tbValidator('json', VLANGroupSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/ipam/vlan-groups/:id/',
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
    '/ipam/vlan-groups/:id/',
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
    tbValidator('json', VLANGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/vlan-groups/:id/',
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
    '/ipam/vlan-groups/:id/',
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
    tbValidator('json', VLANGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/vlan-groups/:id/available-vlans/',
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
  .post(
    '/ipam/vlan-groups/:id/available-vlans/',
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
    tbValidator('json', WritableCreateAvailableVLANSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/vlans/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        vid: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        tenant_group_id: Type.Optional(Type.String()),
        tenant_group: Type.Optional(Type.String()),
        tenant_id: Type.Optional(Type.String()),
        tenant: Type.Optional(Type.String()),
        region_id: Type.Optional(Type.String()),
        region: Type.Optional(Type.String()),
        site_group_id: Type.Optional(Type.String()),
        site_group: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
        site: Type.Optional(Type.String()),
        group_id: Type.Optional(Type.String()),
        group: Type.Optional(Type.String()),
        role_id: Type.Optional(Type.String()),
        role: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        available_on_device: Type.Optional(Type.String()),
        available_on_virtualmachine: Type.Optional(Type.String()),
        l2vpn_id: Type.Optional(Type.String()),
        l2vpn: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        vid__n: Type.Optional(Type.String()),
        vid__lte: Type.Optional(Type.String()),
        vid__lt: Type.Optional(Type.String()),
        vid__gte: Type.Optional(Type.String()),
        vid__gt: Type.Optional(Type.String()),
        name__n: Type.Optional(Type.String()),
        name__ic: Type.Optional(Type.String()),
        name__nic: Type.Optional(Type.String()),
        name__iew: Type.Optional(Type.String()),
        name__niew: Type.Optional(Type.String()),
        name__isw: Type.Optional(Type.String()),
        name__nisw: Type.Optional(Type.String()),
        name__ie: Type.Optional(Type.String()),
        name__nie: Type.Optional(Type.String()),
        name__empty: Type.Optional(Type.String()),
        description__n: Type.Optional(Type.String()),
        description__ic: Type.Optional(Type.String()),
        description__nic: Type.Optional(Type.String()),
        description__iew: Type.Optional(Type.String()),
        description__niew: Type.Optional(Type.String()),
        description__isw: Type.Optional(Type.String()),
        description__nisw: Type.Optional(Type.String()),
        description__ie: Type.Optional(Type.String()),
        description__nie: Type.Optional(Type.String()),
        description__empty: Type.Optional(Type.String()),
        created__n: Type.Optional(Type.String()),
        created__lte: Type.Optional(Type.String()),
        created__lt: Type.Optional(Type.String()),
        created__gte: Type.Optional(Type.String()),
        created__gt: Type.Optional(Type.String()),
        last_updated__n: Type.Optional(Type.String()),
        last_updated__lte: Type.Optional(Type.String()),
        last_updated__lt: Type.Optional(Type.String()),
        last_updated__gte: Type.Optional(Type.String()),
        last_updated__gt: Type.Optional(Type.String()),
        tag__n: Type.Optional(Type.String()),
        tenant_group_id__n: Type.Optional(Type.String()),
        tenant_group__n: Type.Optional(Type.String()),
        tenant_id__n: Type.Optional(Type.String()),
        tenant__n: Type.Optional(Type.String()),
        region_id__n: Type.Optional(Type.String()),
        region__n: Type.Optional(Type.String()),
        site_group_id__n: Type.Optional(Type.String()),
        site_group__n: Type.Optional(Type.String()),
        site_id__n: Type.Optional(Type.String()),
        site__n: Type.Optional(Type.String()),
        group_id__n: Type.Optional(Type.String()),
        group__n: Type.Optional(Type.String()),
        role_id__n: Type.Optional(Type.String()),
        role__n: Type.Optional(Type.String()),
        status__n: Type.Optional(Type.String()),
        l2vpn_id__n: Type.Optional(Type.String()),
        l2vpn__n: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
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
  .put('/ipam/vlans/', tbValidator('json', WritableVLANSchema), (c) => { throw new Error('Not implemented') })
  .post('/ipam/vlans/', tbValidator('json', WritableVLANSchema), (c) => { throw new Error('Not implemented') })
  .delete('/ipam/vlans/', (c) => { throw new Error('Not implemented') })
  .patch('/ipam/vlans/', tbValidator('json', WritableVLANSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/ipam/vlans/:id/',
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
    '/ipam/vlans/:id/',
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
    tbValidator('json', WritableVLANSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/vlans/:id/',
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
    '/ipam/vlans/:id/',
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
    tbValidator('json', WritableVLANSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/vrfs/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        rd: Type.Optional(Type.String()),
        enforce_unique: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        tenant_group_id: Type.Optional(Type.String()),
        tenant_group: Type.Optional(Type.String()),
        tenant_id: Type.Optional(Type.String()),
        tenant: Type.Optional(Type.String()),
        import_target_id: Type.Optional(Type.String()),
        import_target: Type.Optional(Type.String()),
        export_target_id: Type.Optional(Type.String()),
        export_target: Type.Optional(Type.String()),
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
        name__empty: Type.Optional(Type.String()),
        rd__n: Type.Optional(Type.String()),
        rd__ic: Type.Optional(Type.String()),
        rd__nic: Type.Optional(Type.String()),
        rd__iew: Type.Optional(Type.String()),
        rd__niew: Type.Optional(Type.String()),
        rd__isw: Type.Optional(Type.String()),
        rd__nisw: Type.Optional(Type.String()),
        rd__ie: Type.Optional(Type.String()),
        rd__nie: Type.Optional(Type.String()),
        rd__empty: Type.Optional(Type.String()),
        description__n: Type.Optional(Type.String()),
        description__ic: Type.Optional(Type.String()),
        description__nic: Type.Optional(Type.String()),
        description__iew: Type.Optional(Type.String()),
        description__niew: Type.Optional(Type.String()),
        description__isw: Type.Optional(Type.String()),
        description__nisw: Type.Optional(Type.String()),
        description__ie: Type.Optional(Type.String()),
        description__nie: Type.Optional(Type.String()),
        description__empty: Type.Optional(Type.String()),
        created__n: Type.Optional(Type.String()),
        created__lte: Type.Optional(Type.String()),
        created__lt: Type.Optional(Type.String()),
        created__gte: Type.Optional(Type.String()),
        created__gt: Type.Optional(Type.String()),
        last_updated__n: Type.Optional(Type.String()),
        last_updated__lte: Type.Optional(Type.String()),
        last_updated__lt: Type.Optional(Type.String()),
        last_updated__gte: Type.Optional(Type.String()),
        last_updated__gt: Type.Optional(Type.String()),
        tag__n: Type.Optional(Type.String()),
        tenant_group_id__n: Type.Optional(Type.String()),
        tenant_group__n: Type.Optional(Type.String()),
        tenant_id__n: Type.Optional(Type.String()),
        tenant__n: Type.Optional(Type.String()),
        import_target_id__n: Type.Optional(Type.String()),
        import_target__n: Type.Optional(Type.String()),
        export_target_id__n: Type.Optional(Type.String()),
        export_target__n: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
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
  .put('/ipam/vrfs/', tbValidator('json', WritableVRFSchema), (c) => { throw new Error('Not implemented') })
  .post('/ipam/vrfs/', tbValidator('json', WritableVRFSchema), (c) => { throw new Error('Not implemented') })
  .delete('/ipam/vrfs/', (c) => { throw new Error('Not implemented') })
  .patch('/ipam/vrfs/', tbValidator('json', WritableVRFSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/ipam/vrfs/:id/',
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
    '/ipam/vrfs/:id/',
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
    tbValidator('json', WritableVRFSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/vrfs/:id/',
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
    '/ipam/vrfs/:id/',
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
    tbValidator('json', WritableVRFSchema),
    (c) => { throw new Error('Not implemented') },
  )
