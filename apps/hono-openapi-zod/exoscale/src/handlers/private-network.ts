import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({
        ip: z
          .ipv4()
          .meta({ description: 'Static IP address lease for the corresponding network interface' })
          .exactOptional(),
        instance: z
          .object({ id: z.uuid().meta({ description: 'Instance ID' }).exactOptional() })
          .meta({ description: 'Compute instance' }),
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
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({
        ip: z
          .ipv4()
          .meta({ description: 'Static IP address lease for the corresponding network interface' })
          .exactOptional(),
        instance: z.object({ id: z.uuid().meta({ description: 'Instance ID' }) }).exactOptional(),
      }),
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
                z.object({ 'private-networks': z.array(PrivateNetworkSchema).exactOptional() }),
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
      z.object({
        name: z.string().min(1).max(255).meta({ description: 'Private Network name' }),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Private Network description' })
          .exactOptional(),
        netmask: z.ipv4().meta({ description: 'Private Network netmask' }).exactOptional(),
        'start-ip': z
          .ipv4()
          .meta({ description: 'Private Network start IP address' })
          .exactOptional(),
        'end-ip': z.ipv4().meta({ description: 'Private Network end IP address' }).exactOptional(),
        labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
        options: PrivateNetworkOptionsSchema.meta({ description: 'DHCP options' }).exactOptional(),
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
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({ instance: InstanceSchema.meta({ description: 'Compute instance' }) }),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({
        name: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Private Network name' })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Private Network description' })
          .exactOptional(),
        netmask: z.ipv4().meta({ description: 'Private Network netmask' }).exactOptional(),
        'start-ip': z
          .ipv4()
          .meta({ description: 'Private Network start IP address' })
          .exactOptional(),
        'end-ip': z.ipv4().meta({ description: 'Private Network end IP address' }).exactOptional(),
        labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
        options: PrivateNetworkOptionsSchema.meta({ description: 'DHCP options' }).exactOptional(),
      }),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid(), field: z.literal('labels') })),
    (c) => { throw new Error('Not implemented') },
  )
