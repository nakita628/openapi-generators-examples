import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  PrivateNetworkSchema,
  LabelsSchema,
  PrivateNetworkOptionsSchema,
  OperationSchema,
  InstanceSchema,
} from '../components'

export const privateNetworkHandler = new Hono()
  .put(
    '/private-network/:id:attach',
    describeRoute({
      tags: ['private-network'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Attach a Compute instance to a Private Network',
      operationId: 'attach-instance-to-private-network',
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['private-network'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Update the IP address of an instance attached to a managed private network',
      operationId: 'update-private-network-instance-ip',
    }),
    validator(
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
    validator(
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
  .get(
    '/private-network',
    describeRoute({
      tags: ['private-network'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(v.object({ 'private-networks': v.array(PrivateNetworkSchema) })),
              ),
            },
          },
        },
      },
      description: '',
      summary: 'List Private Networks',
      operationId: 'list-private-networks',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/private-network',
    describeRoute({
      tags: ['private-network'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Create a Private Network',
      operationId: 'create-private-network',
    }),
    validator(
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
    describeRoute({
      tags: ['private-network'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Detach a Compute instance from a Private Network',
      operationId: 'detach-instance-from-private-network',
    }),
    validator(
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
    validator(
      'json',
      v.object({ instance: v.pipe(InstanceSchema, v.description('Compute instance')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/private-network/:id',
    describeRoute({
      tags: ['private-network'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(PrivateNetworkSchema) } },
        },
      },
      description: '',
      summary: 'Retrieve Private Network details',
      operationId: 'get-private-network',
    }),
    validator(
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
    describeRoute({
      tags: ['private-network'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Update a Private Network',
      operationId: 'update-private-network',
    }),
    validator(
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
    validator(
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
    describeRoute({
      tags: ['private-network'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Delete a Private Network',
      operationId: 'delete-private-network',
    }),
    validator(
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
    describeRoute({
      tags: ['private-network'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Reset Private Network field',
      operationId: 'reset-private-network-field',
    }),
    validator(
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
