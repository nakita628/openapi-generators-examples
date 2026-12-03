import { Elysia } from 'elysia'
import { agr } from './modules/agr'
import { annotations } from './modules/annotations'
import { enrichment } from './modules/enrichment'
import { genes } from './modules/genes'
import { lookup } from './modules/lookup'
import { maps } from './modules/maps'
import { ontology } from './modules/ontology'
import { pathways } from './modules/pathways'
import { phenotype } from './modules/phenotype'
import { qtls } from './modules/qtls'
import { sslps } from './modules/sslps'
import { stats } from './modules/stats'
import { strains } from './modules/strains'

export const app = new Elysia()
  .use(agr)
  .use(annotations)
  .use(enrichment)
  .use(genes)
  .use(lookup)
  .use(maps)
  .use(ontology)
  .use(pathways)
  .use(phenotype)
  .use(qtls)
  .use(sslps)
  .use(stats)
  .use(strains)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
