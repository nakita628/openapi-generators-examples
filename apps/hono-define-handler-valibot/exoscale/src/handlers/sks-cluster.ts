import { Hono } from 'hono'
import {
  getSksClusterIdNodepoolSksNodepoolIdHandler,
  putSksClusterIdNodepoolSksNodepoolIdHandler,
  deleteSksClusterIdNodepoolSksNodepoolIdHandler,
  getSksClusterIdAuthorityAuthorityCertHandler,
  putSksClusterIdNodepoolSksNodepoolIdScaleHandler,
  putSksClusterIdUpgradeServiceLevelHandler,
  putSksClusterIdRotateCsiCredentialsHandler,
  putSksClusterIdNodepoolSksNodepoolIdEvictHandler,
  getSksClusterHandler,
  postSksClusterHandler,
  getSksClusterIdHandler,
  putSksClusterIdHandler,
  deleteSksClusterIdHandler,
  getSksClusterIdInspectionHandler,
  putSksClusterIdRotateCcmCredentialsHandler,
  putSksClusterIdGenerateKarpenterNodepoolHandler,
  putSksClusterIdGenerateKarpenterExoscaleNodeclassHandler,
  postSksClusterIdNodepoolHandler,
  putSksClusterIdRotateKarpenterCredentialsHandler,
  putSksClusterIdRotateOperatorsCaHandler,
  putSksClusterIdUpgradeHandler,
} from '../routes'

export const sksClusterHandler = new Hono()
  .get(
    '/sks-cluster/:id/nodepool/:sks-nodepool-id',
    getSksClusterIdNodepoolSksNodepoolIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sks-cluster/:id/nodepool/:sks-nodepool-id',
    putSksClusterIdNodepoolSksNodepoolIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sks-cluster/:id/nodepool/:sks-nodepool-id',
    deleteSksClusterIdNodepoolSksNodepoolIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sks-cluster/:id/authority/:authority/cert',
    getSksClusterIdAuthorityAuthorityCertHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sks-cluster/:id/nodepool/:sks-nodepool-id:scale',
    putSksClusterIdNodepoolSksNodepoolIdScaleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sks-cluster/:id/upgrade-service-level',
    putSksClusterIdUpgradeServiceLevelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sks-cluster/:id/rotate-csi-credentials',
    putSksClusterIdRotateCsiCredentialsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sks-cluster/:id/nodepool/:sks-nodepool-id:evict',
    putSksClusterIdNodepoolSksNodepoolIdEvictHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sks-cluster',
    getSksClusterHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sks-cluster',
    postSksClusterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sks-cluster/:id',
    getSksClusterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sks-cluster/:id',
    putSksClusterIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sks-cluster/:id',
    deleteSksClusterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sks-cluster/:id/inspection',
    getSksClusterIdInspectionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sks-cluster/:id/rotate-ccm-credentials',
    putSksClusterIdRotateCcmCredentialsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sks-cluster/:id/generate-karpenter-nodepool',
    putSksClusterIdGenerateKarpenterNodepoolHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sks-cluster/:id/generate-karpenter-exoscale-nodeclass',
    putSksClusterIdGenerateKarpenterExoscaleNodeclassHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sks-cluster/:id/nodepool',
    postSksClusterIdNodepoolHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sks-cluster/:id/rotate-karpenter-credentials',
    putSksClusterIdRotateKarpenterCredentialsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sks-cluster/:id/rotate-operators-ca',
    putSksClusterIdRotateOperatorsCaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sks-cluster/:id/upgrade',
    putSksClusterIdUpgradeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
