import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CheckSchema } from '../components'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/global',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/global',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        class: z.string().min(1).meta({ description: 'Operation class to execute' }),
        name: z.string().meta({ description: 'Name of the workflow rule' }),
        checks: z
          .array(CheckSchema)
          .meta({ description: 'List of conditions that need to apply for the rule to match' }),
        operation: z.string().meta({ description: 'Operation class to execute on match' }),
        entity: z.string().meta({ description: 'The matched entity' }),
        events: z
          .array(z.string().min(1))
          .meta({ description: 'The list of events on which the rule should be validated' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/global/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/global/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Name of the workflow rule' }),
        checks: z
          .array(CheckSchema)
          .meta({ description: 'List of conditions that need to apply for the rule to match' }),
        operation: z.string().meta({ description: 'Operation action to execute on match' }),
        entity: z.string().meta({ description: 'The matched entity' }),
        events: z
          .array(z.string().min(1))
          .meta({ description: 'The list of events on which the rule should be validated' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/global/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/user',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/user',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        class: z.string().min(1).meta({ description: 'Operation class to execute' }),
        name: z.string().meta({ description: 'Name of the workflow rule' }),
        checks: z
          .array(CheckSchema)
          .meta({ description: 'List of conditions that need to apply for the rule to match' }),
        operation: z.string().meta({ description: 'Operation class to execute on match' }),
        entity: z.string().meta({ description: 'The matched entity' }),
        events: z
          .array(z.string().min(1))
          .meta({ description: 'The list of events on which the rule should be validated' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/user/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/user/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Name of the workflow rule' }),
        checks: z
          .array(CheckSchema)
          .meta({ description: 'List of conditions that need to apply for the rule to match' }),
        operation: z.string().meta({ description: 'Operation action to execute on match' }),
        entity: z.string().meta({ description: 'The matched entity' }),
        events: z
          .array(z.string().min(1))
          .meta({ description: 'The list of events on which the rule should be validated' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/user/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
