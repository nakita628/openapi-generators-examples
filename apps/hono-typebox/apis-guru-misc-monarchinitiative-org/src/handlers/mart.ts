import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const martHandler = new Hono()
  .get(
    '/mart/case/:object_category/:taxon',
    tbValidator('param', Type.Object({ taxon: Type.String(), object_category: Type.String() })),
    tbValidator('query', Type.Object({ slim: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mart/disease/:object_category/:taxon',
    tbValidator('param', Type.Object({ taxon: Type.String(), object_category: Type.String() })),
    tbValidator('query', Type.Object({ slim: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mart/gene/:object_category/:taxon',
    tbValidator('param', Type.Object({ taxon: Type.String(), object_category: Type.String() })),
    tbValidator('query', Type.Object({ slim: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mart/ortholog/:taxon1/:taxon2',
    tbValidator('param', Type.Object({ taxon2: Type.String(), taxon1: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mart/paralog/:taxon1/:taxon2',
    tbValidator('param', Type.Object({ taxon2: Type.String(), taxon1: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
