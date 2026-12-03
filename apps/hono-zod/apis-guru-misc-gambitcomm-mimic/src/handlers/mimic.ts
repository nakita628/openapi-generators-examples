import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SyslogMsgSchema, TripletSchema } from '../components'

export const mimicHandler = new Hono()
  .post(
    '/mimic/access/add/:user/:agents/:mask',
    sValidator('param', z.object({ user: z.string(), agents: z.string(), mask: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/mimic/access/del/:user', sValidator('param', z.object({ user: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/mimic/access/get/acldb', (c) => { throw new Error('Not implemented') })
  .get('/mimic/access/get/admindir', (c) => { throw new Error('Not implemented') })
  .get('/mimic/access/get/adminuser', (c) => { throw new Error('Not implemented') })
  .get('/mimic/access/get/enabled', (c) => { throw new Error('Not implemented') })
  .get('/mimic/access/list', (c) => { throw new Error('Not implemented') })
  .put(
    '/mimic/access/load/:filename',
    sValidator('param', z.object({ filename: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/access/save/:filename',
    sValidator('param', z.object({ filename: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/access/set/acldb/:databaseName',
    sValidator('param', z.object({ databaseName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/access/set/enabled/:enabledOrNot',
    sValidator('param', z.object({ enabledOrNot: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mimic/agent/:agentNum/add/:IP',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        IP: z.string(),
      }),
    ),
    sValidator('json', z.array(TripletSchema).meta({ description: 'Triplet array' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mimic/agent/:agentNum/from/add/:IP/:port',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        IP: z.string(),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/agent/:agentNum/from/delete/:IP/:port',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        IP: z.string(),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/from/list',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/changed',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/config_changed',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/delay',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/drops',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/host',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/inform_timeout',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/interface',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/mask',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/mibs',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/num_starts',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/oiddir',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/owner',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/pdusize',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/port',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/privdir',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/protocol',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/read',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/scen',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/sim',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/start',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/state',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/state_changed',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/statistics',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/trace',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/validate',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/get/write',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/halt',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mimic/agent/:agentNum/ipalias/add/:IP/:port/:mask/:interface',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        IP: z.string(),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        mask: z.string(),
        interface: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/agent/:agentNum/ipalias/delete/:IP/:port',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        IP: z.string(),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/ipalias/list',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/ipalias/start/:IP/:port',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        IP: z.string(),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/ipalias/status/:IP/:port',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        IP: z.string(),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/ipalias/stop/:IP/:port',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        IP: z.string(),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/pause',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/coap/get/args',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/coap/get/config',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/coap/get/statistics',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/coap/get/trace',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/coap/set/config/:argument/:value',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        argument: z.string(),
        value: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/coap/set/trace/:enableOrNot',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        enableOrNot: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/dhcp/get/args',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/dhcp/get/config',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/dhcp/get/statistics',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/dhcp/get/trace',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/dhcp/params',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/dhcp/set/config/:argument/:value',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        argument: z.string(),
        value: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/dhcp/set/trace/:enableOrNot',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        enableOrNot: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ipmi/get/args',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ipmi/get/config',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ipmi/get/statistics',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ipmi/get/trace',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ipmi/get/:attr',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        attr: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/ipmi/set/config/:argument/:value',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        argument: z.string(),
        value: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/ipmi/set/trace/:enableOrNot',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        enableOrNot: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/ipmi/set/:attr/:value',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        attr: z.string(),
        value: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/get/protstate',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/get/state',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/message/card',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/message/get/:msgNum/:attr',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        msgNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        attr: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/message/set/:msgNum/:attr/:value',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        msgNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        attr: z.string(),
        value: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/resubscribe/:subNum',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        subNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/runtime/abort',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/runtime/connect',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/runtime/disconnect',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/broker/:brokerAddr',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        brokerAddr: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/cleansession/:cleanOrNot',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        cleanOrNot: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/clientid/:clientID',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        clientID: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/keepalive/:aliveTime',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        aliveTime: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/on_disconnect/:action',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        action: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/password/:password',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        password: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/port/:port',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        port: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/username/:username',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        username: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/willmsg/:msg',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        msg: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/willqos/:qos',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        qos: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/willretain/:retain',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        retain: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/willtopic/:topic',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        topic: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/subscribe/card',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/subscribe/get/:subNum/:attr',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        subNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        attr: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/subscribe/set/:subNum/:attr/:value',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        subNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        attr: z.string(),
        value: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/unsubscribe/:subNum',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        subNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/get/args',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/get/config',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/get/statistics',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/get/trace',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/set/config/:argument/:value',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        argument: z.string(),
        value: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/set/trace/:enableOrNot',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        enableOrNot: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/flow/change/dfs_interval/:interval',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        interval: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/flow/change/tfs_interval/:interval',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        interval: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/flow/change/:flowset-uid/:field-num/:attr/:value',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        'flowset-uid': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        'field-num': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        attr: z.string(),
        value: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/netflow/flow/list',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/netflow/get/args',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/netflow/get/config',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/netflow/get/statistics',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/netflow/get/trace',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/halt',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/reload',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/resume',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/set/collector/:collectorIP',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        collectorIP: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/set/config/:argument/:value',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        argument: z.string(),
        value: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/set/filename/:fileName',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        fileName: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/set/trace/:enableOrNot',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        enableOrNot: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/proxy/get/args',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/proxy/get/config',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/proxy/get/statistics',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/proxy/get/trace',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mimic/agent/:agentNum/protocol/msg/proxy/port/add/:port/:target/:targetPort',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        target: z.string(),
        targetPort: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/proxy/port/isStarted/:port',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/proxy/port/list',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/agent/:agentNum/protocol/msg/proxy/port/remove/:port',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/proxy/port/start/:port',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/proxy/port/stop/:port',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/proxy/set/config/:argument/:value',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        argument: z.string(),
        value: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/proxy/set/trace/:enableOrNot',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        enableOrNot: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/sflow/get/args',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/sflow/get/config',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/sflow/get/statistics',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/sflow/get/trace',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/sflow/halt',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/sflow/reload',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/sflow/resume',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/sflow/set/config/:argument/:value',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        argument: z.string(),
        value: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/sflow/set/trace/:enableOrNot',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        enableOrNot: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/get/args',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/get/config',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/get/statistics',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/get/trace',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/ipalias/disable/:ipaddress/:port',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        ipaddress: z.string(),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/ipalias/enable/:ipaddress/:port',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        ipaddress: z.string(),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/ipalias/isenabled/:ipaddress/:port',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        ipaddress: z.string(),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/ipalias/list',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/set/config/:argument/:value',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        argument: z.string(),
        value: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/set/trace/:enableOrNot',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        enableOrNot: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/access/add/:groupName/:prefix/:securityModel/:securityLevel/:contextMatch/:readView/:writeView/:notifyView',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        groupName: z.string(),
        prefix: z.string(),
        securityModel: z.string(),
        securityLevel: z.string(),
        contextMatch: z.string(),
        readView: z.string(),
        writeView: z.string(),
        notifyView: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/access/clear',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/access/del/:accessName',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        accessName: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/access/list',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/get/config',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/get/context_engineid',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/get/engineboots',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/get/engineid',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/get/enginetime',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/group/add/:groupName/:securityModel/:securityName',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        groupName: z.string(),
        securityModel: z.string(),
        securityName: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/group/clear',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/group/del/:groupName',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        groupName: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/group/list',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/set/config/:parameter/:value',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        parameter: z.string(),
        value: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/user/add/:userName/:securityName/:authProtocol/:authKey/:privProtocol/:privKey',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        userName: z.string(),
        securityName: z.string(),
        authProtocol: z.string(),
        authKey: z.string(),
        privProtocol: z.string(),
        privKey: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/user/clear',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/user/del/:userName',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        userName: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/user/list',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/usm/save',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/usm/saveas/:filename',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        filename: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/vacm/save',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/vacm/saveas/:filename',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        filename: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/view/add/:viewName/:viewType/:subtree/:mask',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        viewName: z.string(),
        viewType: z.string(),
        subtree: z.string(),
        mask: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/view/clear',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/view/del/:viewName',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        viewName: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/view/list',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ssh/get/args',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ssh/get/config',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ssh/get/statistics',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ssh/get/trace',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/ssh/ipalias/disable/:ipaddress/:port',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        ipaddress: z.string(),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/ssh/ipalias/enable/:ipaddress/:port',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        ipaddress: z.string(),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ssh/ipalias/isenabled/:ipaddress/:port',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        ipaddress: z.string(),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ssh/ipalias/list',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/ssh/set/config/:argument/:value',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        argument: z.string(),
        value: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/ssh/set/trace/:enableOrNot',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        enableOrNot: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/syslog/get/args',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/syslog/get/config',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/syslog/get/statistics',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/syslog/get/trace',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/syslog/get/:attr',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        attr: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mimic/agent/:agentNum/protocol/msg/syslog/send/:pri',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        pri: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', SyslogMsgSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/syslog/set/config/:argument/:value',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        argument: z.string(),
        value: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/syslog/set/trace/:enableOrNot',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        enableOrNot: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/syslog/set/:attr/:value',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        attr: z.string(),
        value: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/telnet/connection/logon/:connectionID/:user/:password',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        connectionID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        user: z.string(),
        password: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/telnet/connection/request/:connectionID/:command',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        connectionID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        command: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/telnet/connection/signal/:connectionID/:signalName',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        connectionID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        signalName: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/get/args',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/get/config',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/get/statistics',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/get/trace',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/telnet/ipalias/disable/:ipaddress/:port',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        ipaddress: z.string(),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/telnet/ipalias/enable/:ipaddress/:port',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        ipaddress: z.string(),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/ipalias/isenabled/:ipaddress/:port',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        ipaddress: z.string(),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/ipalias/list',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/server/get/connections',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/server/get/keymap',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/server/get/rulesdb',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/server/get/state',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/server/get/userdb',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/server/get/users',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/telnet/set/config/:argument/:value',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        argument: z.string(),
        value: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/telnet/set/trace/:enableOrNot',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        enableOrNot: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tftp/get/args',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tftp/get/config',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tftp/get/statistics',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tftp/get/trace',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mimic/agent/:agentNum/protocol/msg/tftp/session/read/server/:srcfile',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        srcfile: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mimic/agent/:agentNum/protocol/msg/tftp/session/write/server/:srcfile',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        srcfile: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/tftp/set/config/:argument/:value',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        argument: z.string(),
        value: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/tftp/set/trace/:enableOrNot',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        enableOrNot: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tftp/:sessionID/get/:parameter',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        sessionID: z.string(),
        parameter: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/tftp/:sessionID/set/:parameter/:value',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        sessionID: z.string(),
        parameter: z.string(),
        value: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/tftp/:sessionID/start',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        sessionID: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tftp/:sessionID/status',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        sessionID: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/tftp/:sessionID/stop',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        sessionID: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tod/get/args',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tod/get/config',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tod/get/statistics',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tod/get/trace',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tod/gettime/server/:serverAddr/port/:portNum/script/:scriptName/timeout/:timeSec/retries/:numRetries',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        serverAddr: z.string(),
        portNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        scriptName: z.string(),
        timeSec: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        numRetries: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/tod/set/config/:argument/:value',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        argument: z.string(),
        value: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/tod/set/trace/:enableOrNot',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        enableOrNot: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/web/get/args',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/web/get/config',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/web/get/statistics',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/web/get/trace',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mimic/agent/:agentNum/protocol/msg/web/port/add/:port',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/web/port/exists/:port',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/agent/:agentNum/protocol/msg/web/port/remove/:port',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/web/port/set/:port/:protocol/:version',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        protocol: z.string(),
        version: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/web/port/start/:port',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/web/port/stop/:port',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/web/set/config/:argument/:value',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        argument: z.string(),
        value: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/web/set/trace/:enableOrNot',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        enableOrNot: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/:prot/get/config',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        prot: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/reload',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/agent/:agentNum/remove',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/resume',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/save',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/delay/:delay',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        delay: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/drops/:drops',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        drops: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/host/:host',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        host: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/inform_timeout/:inform_timeout',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        inform_timeout: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/interface/:interface',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        interface: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/mask/:mask',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        mask: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/mibs',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', z.array(TripletSchema).meta({ description: 'Triplet array' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/oiddir/:oiddir',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        oiddir: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/owner/:owner',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        owner: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/pdusize/:pdusize',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        pdusize: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/port/:port',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/privdir/:privdir',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        privdir: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/protocol',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', z.array(z.string().meta({ description: 'Protocol string' }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/read/:read',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        read: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/start/:start',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        start: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/trace/:trace',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        trace: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/validate/:validate',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        validate: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/set/write/:write',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        write: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/start',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/stop',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/store/copy/:otherAgent',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        otherAgent: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/store/exists/:var',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        var: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/store/get/:var',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        var: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/store/list',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/store/lreplace/:var/:index',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        var: z.string(),
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', z.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/store/persists/:var',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        var: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/store/set/:var/:persist',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        var: z.string(),
        persist: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', z.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/store/unset/:var',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        var: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mimic/agent/:agentNum/timer/script/add/:script/:interval/:arg',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        script: z.string(),
        interval: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        arg: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/agent/:agentNum/timer/script/delete/:script/:interval/:arg',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        script: z.string(),
        interval: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        arg: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/timer/script/list',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mimic/agent/:agentNum/trap/config/add/:IP/:port',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        IP: z.string(),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/agent/:agentNum/trap/config/delete/:IP/:port',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        IP: z.string(),
        port: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/trap/config/list',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/trap/list',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mimic/agent/:agentNum/value/add/:object/:instance',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        object: z.string(),
        instance: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/value/eval/:object/:instance',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        object: z.string(),
        instance: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/value/get/:object/:instance/:variable',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        object: z.string(),
        instance: z.string(),
        variable: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/value/info/:object',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        object: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/value/instances/:object',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        object: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/value/list/:OID',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        OID: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/value/meval/:objInsArray',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        objInsArray: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/value/mget/:objInsVarArray',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        objInsVarArray: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/value/mib/:object',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        object: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/value/mset',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', z.array(z.array(z.string()))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/value/munset',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', z.array(z.array(z.string()))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/value/name/:OID',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        OID: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/value/oid/:object',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        object: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/agent/:agentNum/value/remove/:object/:instance',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        object: z.string(),
        instance: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/value/set/:object/:instance/:variable',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        object: z.string(),
        instance: z.string(),
        variable: z.string(),
      }),
    ),
    sValidator('json', z.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/value/split/:OID',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        OID: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/value/state/get/:object',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        object: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/value/state/set/:object/:state',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        object: z.string(),
        state: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/agent/:agentNum/value/unset/:object/:instance/:variable',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        object: z.string(),
        instance: z.string(),
        variable: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/agent/:agentNum/value/variables/:object/:instance',
    sValidator(
      'param',
      z.object({
        agentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        object: z.string(),
        instance: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mimic/clear/:firstAgentNum/:lastAgentNum',
    sValidator(
      'param',
      z.object({
        firstAgentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        lastAgentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/mimic/get/active_data_list', (c) => { throw new Error('Not implemented') })
  .get('/mimic/get/active_list', (c) => { throw new Error('Not implemented') })
  .get('/mimic/get/cfgfile', (c) => { throw new Error('Not implemented') })
  .get('/mimic/get/cfgfile_changed', (c) => { throw new Error('Not implemented') })
  .get('/mimic/get/changed_config_list', (c) => { throw new Error('Not implemented') })
  .get('/mimic/get/changed_state_list', (c) => { throw new Error('Not implemented') })
  .get('/mimic/get/clients', (c) => { throw new Error('Not implemented') })
  .get('/mimic/get/configured_list', (c) => { throw new Error('Not implemented') })
  .get('/mimic/get/interfaces', (c) => { throw new Error('Not implemented') })
  .get('/mimic/get/last', (c) => { throw new Error('Not implemented') })
  .get('/mimic/get/log', (c) => { throw new Error('Not implemented') })
  .get('/mimic/get/max', (c) => { throw new Error('Not implemented') })
  .get('/mimic/get/netaddr', (c) => { throw new Error('Not implemented') })
  .get('/mimic/get/netdev', (c) => { throw new Error('Not implemented') })
  .get('/mimic/get/product', (c) => { throw new Error('Not implemented') })
  .get('/mimic/get/protocols', (c) => { throw new Error('Not implemented') })
  .get('/mimic/get/return', (c) => { throw new Error('Not implemented') })
  .get('/mimic/get/version', (c) => { throw new Error('Not implemented') })
  .put(
    '/mimic/load/:cfgFile/:firstAgentNum/:lastAgentNum/:startAgentNum',
    sValidator(
      'param',
      z.object({
        cfgFile: z.string(),
        firstAgentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        lastAgentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        startAgentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mimic/mget/:infoArray',
    sValidator(
      'param',
      z.object({
        infoArray: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/mimic/protocol/msg/coap/get/stats_hdr', (c) => { throw new Error('Not implemented') })
  .get('/mimic/protocol/msg/dhcp/get/stats_hdr', (c) => { throw new Error('Not implemented') })
  .get('/mimic/protocol/msg/ipmi/get/stats_hdr', (c) => { throw new Error('Not implemented') })
  .get('/mimic/protocol/msg/mqtt/get/stats_hdr', (c) => { throw new Error('Not implemented') })
  .get('/mimic/protocol/msg/netflow/get/stats_hdr', (c) => { throw new Error('Not implemented') })
  .get('/mimic/protocol/msg/proxy/get/stats_hdr', (c) => { throw new Error('Not implemented') })
  .get('/mimic/protocol/msg/sflow/get/stats_hdr', (c) => { throw new Error('Not implemented') })
  .get('/mimic/protocol/msg/snmptcp/get/stats_hdr', (c) => { throw new Error('Not implemented') })
  .get('/mimic/protocol/msg/ssh/get/stats_hdr', (c) => { throw new Error('Not implemented') })
  .get('/mimic/protocol/msg/syslog/get/stats_hdr', (c) => { throw new Error('Not implemented') })
  .get('/mimic/protocol/msg/telnet/get/stats_hdr', (c) => { throw new Error('Not implemented') })
  .get('/mimic/protocol/msg/tftp/get/stats_hdr', (c) => { throw new Error('Not implemented') })
  .get('/mimic/protocol/msg/tod/get/stats_hdr', (c) => { throw new Error('Not implemented') })
  .get('/mimic/protocol/msg/web/get/stats_hdr', (c) => { throw new Error('Not implemented') })
  .put('/mimic/save', (c) => { throw new Error('Not implemented') })
  .put(
    '/mimic/saveas/:cfgFile/:firstAgentNum/:lastAgentNum',
    sValidator(
      'param',
      z.object({
        cfgFile: z.string(),
        firstAgentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        lastAgentNum: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/mimic/set/log', sValidator('json', z.string()), (c) => { throw new Error('Not implemented') })
  .put('/mimic/set/netdev', (c) => { throw new Error('Not implemented') })
  .put('/mimic/set/persistent', (c) => { throw new Error('Not implemented') })
  .put('/mimic/start', (c) => { throw new Error('Not implemented') })
  .put('/mimic/stop', (c) => { throw new Error('Not implemented') })
  .get('/mimic/store/exists/:var', sValidator('param', z.object({ var: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/mimic/store/get/:var', sValidator('param', z.object({ var: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/mimic/store/list', (c) => { throw new Error('Not implemented') })
  .put(
    '/mimic/store/lreplace/:var/:index',
    sValidator(
      'param',
      z.object({
        var: z.string(),
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', z.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/mimic/store/persists/:var', sValidator('param', z.object({ var: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/mimic/store/set/:var/:persist',
    sValidator(
      'param',
      z.object({
        var: z.string(),
        persist: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', z.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/mimic/store/unset/:var', sValidator('param', z.object({ var: z.string() })), (c) => { throw new Error('Not implemented') })
  .put('/mimic/terminate', (c) => { throw new Error('Not implemented') })
  .post(
    '/mimic/timer/script/add/:script/:interval/:arg',
    sValidator(
      'param',
      z.object({
        script: z.string(),
        interval: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        arg: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mimic/timer/script/delete/:script/:interval/:arg',
    sValidator(
      'param',
      z.object({
        script: z.string(),
        interval: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        arg: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/mimic/timer/script/list', (c) => { throw new Error('Not implemented') })
