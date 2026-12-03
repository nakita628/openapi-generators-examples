import { Elysia } from 'elysia'
import {
  CapabilitiesConfigSchema,
  ConfigSchema,
  CustomViewerSchema,
  ErrorSchema,
  GarbageCollectionConfigSchema,
  StorageConfigSchema,
  StorageConfigListSchema,
  UIConfigSchema,
  VersionConfigSchema,
} from '../../components/schemas'
import { ConfigModel } from './model'

export const config = new Elysia()
  .model({
    CapabilitiesConfig: CapabilitiesConfigSchema,
    Config: ConfigSchema,
    CustomViewer: CustomViewerSchema,
    Error: ErrorSchema,
    GarbageCollectionConfig: GarbageCollectionConfigSchema,
    StorageConfig: StorageConfigSchema,
    StorageConfigList: StorageConfigListSchema,
    UIConfig: UIConfigSchema,
    VersionConfig: VersionConfigSchema,
  })
  .get('/config', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Config', 401: 'Error' },
    detail: {
      tags: ['config'],
      description: 'retrieve lakeFS configuration',
      operationId: 'getConfig',
    },
  })
  .get('/config/version', () => { throw new Error('Not implemented') }, {
    response: { 200: 'VersionConfig', 401: 'Error' },
    detail: {
      tags: ['internal'],
      description: 'get version of lakeFS server',
      operationId: 'getLakeFSVersion',
    },
  })
  .get('/config/storage', () => { throw new Error('Not implemented') }, {
    response: { 200: 'StorageConfig', 401: 'Error' },
    detail: {
      tags: ['internal'],
      description: 'retrieve lakeFS storage configuration',
      operationId: 'getStorageConfig',
    },
  })
  .get('/config/garbage-collection', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GarbageCollectionConfig', 401: 'Error' },
    detail: {
      tags: ['internal'],
      description: 'get information of gc settings',
      operationId: 'getGarbageCollectionConfig',
    },
  })
