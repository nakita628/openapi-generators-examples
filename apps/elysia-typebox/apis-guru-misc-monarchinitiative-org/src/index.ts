import { Elysia } from 'elysia'
import { association } from './modules/association'
import { bioentity } from './modules/bioentity'
import { bioentityset } from './modules/bioentityset'
import { cam } from './modules/cam'
import { evidence } from './modules/evidence'
import { genome } from './modules/genome'
import { graph } from './modules/graph'
import { identifier } from './modules/identifier'
import { individual } from './modules/individual'
import { mart } from './modules/mart'
import { metadata } from './modules/metadata'
import { mme } from './modules/mme'
import { nlp } from './modules/nlp'
import { ontol } from './modules/ontol'
import { ontology } from './modules/ontology'
import { owl } from './modules/owl'
import { pair } from './modules/pair'
import { relation } from './modules/relation'
import { search } from './modules/search'
import { sim } from './modules/sim'
import { variation } from './modules/variation'

export const app = new Elysia()
  .use(association)
  .use(bioentity)
  .use(bioentityset)
  .use(cam)
  .use(evidence)
  .use(genome)
  .use(graph)
  .use(identifier)
  .use(individual)
  .use(mart)
  .use(metadata)
  .use(mme)
  .use(nlp)
  .use(ontol)
  .use(ontology)
  .use(owl)
  .use(pair)
  .use(relation)
  .use(search)
  .use(sim)
  .use(variation)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
