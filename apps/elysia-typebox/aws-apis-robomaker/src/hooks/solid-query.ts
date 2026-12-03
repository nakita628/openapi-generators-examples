import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getBatchDeleteWorldsKey() {
  return ['batchDeleteWorlds'] as const
}

export function getBatchDescribeSimulationJobKey() {
  return ['batchDescribeSimulationJob'] as const
}

export function getCancelDeploymentJobKey() {
  return ['cancelDeploymentJob'] as const
}

export function getCancelSimulationJobKey() {
  return ['cancelSimulationJob'] as const
}

export function getCancelSimulationJobBatchKey() {
  return ['cancelSimulationJobBatch'] as const
}

export function getCancelWorldExportJobKey() {
  return ['cancelWorldExportJob'] as const
}

export function getCancelWorldGenerationJobKey() {
  return ['cancelWorldGenerationJob'] as const
}

export function getCreateDeploymentJobKey() {
  return ['createDeploymentJob'] as const
}

export function getCreateFleetKey() {
  return ['createFleet'] as const
}

export function getCreateRobotKey() {
  return ['createRobot'] as const
}

export function getCreateRobotApplicationKey() {
  return ['createRobotApplication'] as const
}

export function getCreateRobotApplicationVersionKey() {
  return ['createRobotApplicationVersion'] as const
}

export function getCreateSimulationApplicationKey() {
  return ['createSimulationApplication'] as const
}

export function getCreateSimulationApplicationVersionKey() {
  return ['createSimulationApplicationVersion'] as const
}

export function getCreateSimulationJobKey() {
  return ['createSimulationJob'] as const
}

export function getCreateWorldExportJobKey() {
  return ['createWorldExportJob'] as const
}

export function getCreateWorldGenerationJobKey() {
  return ['createWorldGenerationJob'] as const
}

export function getCreateWorldTemplateKey() {
  return ['createWorldTemplate'] as const
}

export function getDeleteFleetKey() {
  return ['deleteFleet'] as const
}

export function getDeleteRobotKey() {
  return ['deleteRobot'] as const
}

export function getDeleteRobotApplicationKey() {
  return ['deleteRobotApplication'] as const
}

export function getDeleteSimulationApplicationKey() {
  return ['deleteSimulationApplication'] as const
}

export function getDeleteWorldTemplateKey() {
  return ['deleteWorldTemplate'] as const
}

export function getDeregisterRobotKey() {
  return ['deregisterRobot'] as const
}

export function getDescribeDeploymentJobKey() {
  return ['describeDeploymentJob'] as const
}

export function getDescribeFleetKey() {
  return ['describeFleet'] as const
}

export function getDescribeRobotKey() {
  return ['describeRobot'] as const
}

export function getDescribeRobotApplicationKey() {
  return ['describeRobotApplication'] as const
}

export function getDescribeSimulationApplicationKey() {
  return ['describeSimulationApplication'] as const
}

export function getDescribeSimulationJobKey() {
  return ['describeSimulationJob'] as const
}

export function getDescribeSimulationJobBatchKey() {
  return ['describeSimulationJobBatch'] as const
}

export function getDescribeWorldKey() {
  return ['describeWorld'] as const
}

export function getDescribeWorldExportJobKey() {
  return ['describeWorldExportJob'] as const
}

export function getDescribeWorldGenerationJobKey() {
  return ['describeWorldGenerationJob'] as const
}

export function getDescribeWorldTemplateKey() {
  return ['describeWorldTemplate'] as const
}

export function getGetWorldTemplateBodyKey() {
  return ['getWorldTemplateBody'] as const
}

export function getListDeploymentJobsKey() {
  return ['listDeploymentJobs'] as const
}

export function getListFleetsKey() {
  return ['listFleets'] as const
}

export function getListRobotApplicationsKey() {
  return ['listRobotApplications'] as const
}

export function getListRobotsKey() {
  return ['listRobots'] as const
}

export function getListSimulationApplicationsKey() {
  return ['listSimulationApplications'] as const
}

export function getListSimulationJobBatchesKey() {
  return ['listSimulationJobBatches'] as const
}

export function getListSimulationJobsKey() {
  return ['listSimulationJobs'] as const
}

export function getListWorldExportJobsKey() {
  return ['listWorldExportJobs'] as const
}

export function getListWorldGenerationJobsKey() {
  return ['listWorldGenerationJobs'] as const
}

export function getListWorldTemplatesKey() {
  return ['listWorldTemplates'] as const
}

export function getListWorldsKey() {
  return ['listWorlds'] as const
}

export function getRegisterRobotKey() {
  return ['registerRobot'] as const
}

export function getRestartSimulationJobKey() {
  return ['restartSimulationJob'] as const
}

export function getStartSimulationJobBatchKey() {
  return ['startSimulationJobBatch'] as const
}

export function getSyncDeploymentJobKey() {
  return ['syncDeploymentJob'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getUpdateRobotApplicationKey() {
  return ['updateRobotApplication'] as const
}

export function getUpdateSimulationApplicationKey() {
  return ['updateSimulationApplication'] as const
}

export function getUpdateWorldTemplateKey() {
  return ['updateWorldTemplate'] as const
}

export function getPostBatchDeleteWorldsMutationKey() {
  return ['batchDeleteWorlds', '/batchDeleteWorlds', 'POST'] as const
}

export function getPostBatchDeleteWorldsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.batchDeleteWorlds.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.batchDeleteWorlds.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.batchDeleteWorlds.post>[0]
      options?: Parameters<typeof client.batchDeleteWorlds.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBatchDeleteWorldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.batchDeleteWorlds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBatchDeleteWorlds<
  TError = Exclude<Awaited<ReturnType<typeof client.batchDeleteWorlds.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.batchDeleteWorlds.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.batchDeleteWorlds.post>[0]
            options?: Parameters<typeof client.batchDeleteWorlds.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBatchDeleteWorldsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostBatchDescribeSimulationJobMutationKey() {
  return ['batchDescribeSimulationJob', '/batchDescribeSimulationJob', 'POST'] as const
}

export function getPostBatchDescribeSimulationJobMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.batchDescribeSimulationJob.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.batchDescribeSimulationJob.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.batchDescribeSimulationJob.post>[0]
      options?: Parameters<typeof client.batchDescribeSimulationJob.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBatchDescribeSimulationJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.batchDescribeSimulationJob.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBatchDescribeSimulationJob<
  TError = Exclude<
    Awaited<ReturnType<typeof client.batchDescribeSimulationJob.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.batchDescribeSimulationJob.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.batchDescribeSimulationJob.post>[0]
            options?: Parameters<typeof client.batchDescribeSimulationJob.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBatchDescribeSimulationJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCancelDeploymentJobMutationKey() {
  return ['cancelDeploymentJob', '/cancelDeploymentJob', 'POST'] as const
}

export function getPostCancelDeploymentJobMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cancelDeploymentJob.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cancelDeploymentJob.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cancelDeploymentJob.post>[0]
      options?: Parameters<typeof client.cancelDeploymentJob.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCancelDeploymentJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cancelDeploymentJob.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCancelDeploymentJob<
  TError = Exclude<Awaited<ReturnType<typeof client.cancelDeploymentJob.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.cancelDeploymentJob.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.cancelDeploymentJob.post>[0]
            options?: Parameters<typeof client.cancelDeploymentJob.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCancelDeploymentJobMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCancelSimulationJobMutationKey() {
  return ['cancelSimulationJob', '/cancelSimulationJob', 'POST'] as const
}

export function getPostCancelSimulationJobMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cancelSimulationJob.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cancelSimulationJob.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cancelSimulationJob.post>[0]
      options?: Parameters<typeof client.cancelSimulationJob.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCancelSimulationJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cancelSimulationJob.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCancelSimulationJob<
  TError = Exclude<Awaited<ReturnType<typeof client.cancelSimulationJob.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.cancelSimulationJob.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.cancelSimulationJob.post>[0]
            options?: Parameters<typeof client.cancelSimulationJob.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCancelSimulationJobMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCancelSimulationJobBatchMutationKey() {
  return ['cancelSimulationJobBatch', '/cancelSimulationJobBatch', 'POST'] as const
}

export function getPostCancelSimulationJobBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cancelSimulationJobBatch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.cancelSimulationJobBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.cancelSimulationJobBatch.post>[0]
      options?: Parameters<typeof client.cancelSimulationJobBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCancelSimulationJobBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cancelSimulationJobBatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCancelSimulationJobBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.cancelSimulationJobBatch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.cancelSimulationJobBatch.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.cancelSimulationJobBatch.post>[0]
            options?: Parameters<typeof client.cancelSimulationJobBatch.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCancelSimulationJobBatchMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCancelWorldExportJobMutationKey() {
  return ['cancelWorldExportJob', '/cancelWorldExportJob', 'POST'] as const
}

export function getPostCancelWorldExportJobMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cancelWorldExportJob.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cancelWorldExportJob.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cancelWorldExportJob.post>[0]
      options?: Parameters<typeof client.cancelWorldExportJob.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCancelWorldExportJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cancelWorldExportJob.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCancelWorldExportJob<
  TError = Exclude<Awaited<ReturnType<typeof client.cancelWorldExportJob.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.cancelWorldExportJob.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.cancelWorldExportJob.post>[0]
            options?: Parameters<typeof client.cancelWorldExportJob.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCancelWorldExportJobMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCancelWorldGenerationJobMutationKey() {
  return ['cancelWorldGenerationJob', '/cancelWorldGenerationJob', 'POST'] as const
}

export function getPostCancelWorldGenerationJobMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cancelWorldGenerationJob.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.cancelWorldGenerationJob.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.cancelWorldGenerationJob.post>[0]
      options?: Parameters<typeof client.cancelWorldGenerationJob.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCancelWorldGenerationJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cancelWorldGenerationJob.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCancelWorldGenerationJob<
  TError = Exclude<Awaited<ReturnType<typeof client.cancelWorldGenerationJob.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.cancelWorldGenerationJob.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.cancelWorldGenerationJob.post>[0]
            options?: Parameters<typeof client.cancelWorldGenerationJob.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCancelWorldGenerationJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCreateDeploymentJobMutationKey() {
  return ['createDeploymentJob', '/createDeploymentJob', 'POST'] as const
}

export function getPostCreateDeploymentJobMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.createDeploymentJob.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.createDeploymentJob.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.createDeploymentJob.post>[0]
      options?: Parameters<typeof client.createDeploymentJob.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateDeploymentJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createDeploymentJob.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateDeploymentJob<
  TError = Exclude<Awaited<ReturnType<typeof client.createDeploymentJob.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.createDeploymentJob.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.createDeploymentJob.post>[0]
            options?: Parameters<typeof client.createDeploymentJob.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCreateDeploymentJobMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCreateFleetMutationKey() {
  return ['createFleet', '/createFleet', 'POST'] as const
}

export function getPostCreateFleetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.createFleet.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.createFleet.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.createFleet.post>[0]
      options?: Parameters<typeof client.createFleet.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateFleetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createFleet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateFleet<
  TError = Exclude<Awaited<ReturnType<typeof client.createFleet.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.createFleet.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.createFleet.post>[0]
            options?: Parameters<typeof client.createFleet.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCreateFleetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCreateRobotMutationKey() {
  return ['createRobot', '/createRobot', 'POST'] as const
}

export function getPostCreateRobotMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.createRobot.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.createRobot.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.createRobot.post>[0]
      options?: Parameters<typeof client.createRobot.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateRobotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createRobot.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateRobot<
  TError = Exclude<Awaited<ReturnType<typeof client.createRobot.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.createRobot.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.createRobot.post>[0]
            options?: Parameters<typeof client.createRobot.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCreateRobotMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCreateRobotApplicationMutationKey() {
  return ['createRobotApplication', '/createRobotApplication', 'POST'] as const
}

export function getPostCreateRobotApplicationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.createRobotApplication.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.createRobotApplication.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.createRobotApplication.post>[0]
      options?: Parameters<typeof client.createRobotApplication.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateRobotApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createRobotApplication.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateRobotApplication<
  TError = Exclude<Awaited<ReturnType<typeof client.createRobotApplication.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.createRobotApplication.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.createRobotApplication.post>[0]
            options?: Parameters<typeof client.createRobotApplication.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCreateRobotApplicationMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCreateRobotApplicationVersionMutationKey() {
  return ['createRobotApplicationVersion', '/createRobotApplicationVersion', 'POST'] as const
}

export function getPostCreateRobotApplicationVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.createRobotApplicationVersion.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.createRobotApplicationVersion.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.createRobotApplicationVersion.post>[0]
      options?: Parameters<typeof client.createRobotApplicationVersion.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateRobotApplicationVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createRobotApplicationVersion.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateRobotApplicationVersion<
  TError = Exclude<
    Awaited<ReturnType<typeof client.createRobotApplicationVersion.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.createRobotApplicationVersion.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.createRobotApplicationVersion.post>[0]
            options?: Parameters<typeof client.createRobotApplicationVersion.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCreateRobotApplicationVersionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCreateSimulationApplicationMutationKey() {
  return ['createSimulationApplication', '/createSimulationApplication', 'POST'] as const
}

export function getPostCreateSimulationApplicationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.createSimulationApplication.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.createSimulationApplication.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.createSimulationApplication.post>[0]
      options?: Parameters<typeof client.createSimulationApplication.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateSimulationApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createSimulationApplication.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateSimulationApplication<
  TError = Exclude<
    Awaited<ReturnType<typeof client.createSimulationApplication.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.createSimulationApplication.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.createSimulationApplication.post>[0]
            options?: Parameters<typeof client.createSimulationApplication.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCreateSimulationApplicationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCreateSimulationApplicationVersionMutationKey() {
  return [
    'createSimulationApplicationVersion',
    '/createSimulationApplicationVersion',
    'POST',
  ] as const
}

export function getPostCreateSimulationApplicationVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.createSimulationApplicationVersion.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.createSimulationApplicationVersion.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.createSimulationApplicationVersion.post>[0]
      options?: Parameters<typeof client.createSimulationApplicationVersion.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateSimulationApplicationVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createSimulationApplicationVersion.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateSimulationApplicationVersion<
  TError = Exclude<
    Awaited<ReturnType<typeof client.createSimulationApplicationVersion.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.createSimulationApplicationVersion.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.createSimulationApplicationVersion.post>[0]
            options?: Parameters<typeof client.createSimulationApplicationVersion.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCreateSimulationApplicationVersionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCreateSimulationJobMutationKey() {
  return ['createSimulationJob', '/createSimulationJob', 'POST'] as const
}

export function getPostCreateSimulationJobMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.createSimulationJob.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.createSimulationJob.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.createSimulationJob.post>[0]
      options?: Parameters<typeof client.createSimulationJob.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateSimulationJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createSimulationJob.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateSimulationJob<
  TError = Exclude<Awaited<ReturnType<typeof client.createSimulationJob.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.createSimulationJob.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.createSimulationJob.post>[0]
            options?: Parameters<typeof client.createSimulationJob.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCreateSimulationJobMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCreateWorldExportJobMutationKey() {
  return ['createWorldExportJob', '/createWorldExportJob', 'POST'] as const
}

export function getPostCreateWorldExportJobMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.createWorldExportJob.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.createWorldExportJob.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.createWorldExportJob.post>[0]
      options?: Parameters<typeof client.createWorldExportJob.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateWorldExportJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createWorldExportJob.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateWorldExportJob<
  TError = Exclude<Awaited<ReturnType<typeof client.createWorldExportJob.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.createWorldExportJob.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.createWorldExportJob.post>[0]
            options?: Parameters<typeof client.createWorldExportJob.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCreateWorldExportJobMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCreateWorldGenerationJobMutationKey() {
  return ['createWorldGenerationJob', '/createWorldGenerationJob', 'POST'] as const
}

export function getPostCreateWorldGenerationJobMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.createWorldGenerationJob.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.createWorldGenerationJob.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.createWorldGenerationJob.post>[0]
      options?: Parameters<typeof client.createWorldGenerationJob.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateWorldGenerationJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createWorldGenerationJob.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateWorldGenerationJob<
  TError = Exclude<Awaited<ReturnType<typeof client.createWorldGenerationJob.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.createWorldGenerationJob.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.createWorldGenerationJob.post>[0]
            options?: Parameters<typeof client.createWorldGenerationJob.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCreateWorldGenerationJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCreateWorldTemplateMutationKey() {
  return ['createWorldTemplate', '/createWorldTemplate', 'POST'] as const
}

export function getPostCreateWorldTemplateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.createWorldTemplate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.createWorldTemplate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.createWorldTemplate.post>[0]
      options?: Parameters<typeof client.createWorldTemplate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateWorldTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createWorldTemplate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateWorldTemplate<
  TError = Exclude<Awaited<ReturnType<typeof client.createWorldTemplate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.createWorldTemplate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.createWorldTemplate.post>[0]
            options?: Parameters<typeof client.createWorldTemplate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCreateWorldTemplateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeleteFleetMutationKey() {
  return ['deleteFleet', '/deleteFleet', 'POST'] as const
}

export function getPostDeleteFleetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteFleet.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.deleteFleet.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.deleteFleet.post>[0]
      options?: Parameters<typeof client.deleteFleet.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteFleetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deleteFleet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteFleet<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteFleet.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.deleteFleet.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.deleteFleet.post>[0]
            options?: Parameters<typeof client.deleteFleet.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDeleteFleetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeleteRobotMutationKey() {
  return ['deleteRobot', '/deleteRobot', 'POST'] as const
}

export function getPostDeleteRobotMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteRobot.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.deleteRobot.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.deleteRobot.post>[0]
      options?: Parameters<typeof client.deleteRobot.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteRobotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deleteRobot.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteRobot<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteRobot.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.deleteRobot.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.deleteRobot.post>[0]
            options?: Parameters<typeof client.deleteRobot.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDeleteRobotMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeleteRobotApplicationMutationKey() {
  return ['deleteRobotApplication', '/deleteRobotApplication', 'POST'] as const
}

export function getPostDeleteRobotApplicationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteRobotApplication.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.deleteRobotApplication.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.deleteRobotApplication.post>[0]
      options?: Parameters<typeof client.deleteRobotApplication.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteRobotApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deleteRobotApplication.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteRobotApplication<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteRobotApplication.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.deleteRobotApplication.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.deleteRobotApplication.post>[0]
            options?: Parameters<typeof client.deleteRobotApplication.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDeleteRobotApplicationMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeleteSimulationApplicationMutationKey() {
  return ['deleteSimulationApplication', '/deleteSimulationApplication', 'POST'] as const
}

export function getPostDeleteSimulationApplicationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.deleteSimulationApplication.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.deleteSimulationApplication.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.deleteSimulationApplication.post>[0]
      options?: Parameters<typeof client.deleteSimulationApplication.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteSimulationApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deleteSimulationApplication.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteSimulationApplication<
  TError = Exclude<
    Awaited<ReturnType<typeof client.deleteSimulationApplication.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.deleteSimulationApplication.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.deleteSimulationApplication.post>[0]
            options?: Parameters<typeof client.deleteSimulationApplication.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDeleteSimulationApplicationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeleteWorldTemplateMutationKey() {
  return ['deleteWorldTemplate', '/deleteWorldTemplate', 'POST'] as const
}

export function getPostDeleteWorldTemplateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteWorldTemplate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.deleteWorldTemplate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.deleteWorldTemplate.post>[0]
      options?: Parameters<typeof client.deleteWorldTemplate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteWorldTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deleteWorldTemplate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteWorldTemplate<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteWorldTemplate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.deleteWorldTemplate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.deleteWorldTemplate.post>[0]
            options?: Parameters<typeof client.deleteWorldTemplate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDeleteWorldTemplateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeregisterRobotMutationKey() {
  return ['deregisterRobot', '/deregisterRobot', 'POST'] as const
}

export function getPostDeregisterRobotMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deregisterRobot.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.deregisterRobot.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.deregisterRobot.post>[0]
      options?: Parameters<typeof client.deregisterRobot.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeregisterRobotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deregisterRobot.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeregisterRobot<
  TError = Exclude<Awaited<ReturnType<typeof client.deregisterRobot.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.deregisterRobot.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.deregisterRobot.post>[0]
            options?: Parameters<typeof client.deregisterRobot.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDeregisterRobotMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDescribeDeploymentJobMutationKey() {
  return ['describeDeploymentJob', '/describeDeploymentJob', 'POST'] as const
}

export function getPostDescribeDeploymentJobMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.describeDeploymentJob.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.describeDeploymentJob.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.describeDeploymentJob.post>[0]
      options?: Parameters<typeof client.describeDeploymentJob.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeDeploymentJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.describeDeploymentJob.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeDeploymentJob<
  TError = Exclude<Awaited<ReturnType<typeof client.describeDeploymentJob.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.describeDeploymentJob.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.describeDeploymentJob.post>[0]
            options?: Parameters<typeof client.describeDeploymentJob.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDescribeDeploymentJobMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDescribeFleetMutationKey() {
  return ['describeFleet', '/describeFleet', 'POST'] as const
}

export function getPostDescribeFleetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.describeFleet.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.describeFleet.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.describeFleet.post>[0]
      options?: Parameters<typeof client.describeFleet.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeFleetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.describeFleet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeFleet<
  TError = Exclude<Awaited<ReturnType<typeof client.describeFleet.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.describeFleet.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.describeFleet.post>[0]
            options?: Parameters<typeof client.describeFleet.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDescribeFleetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDescribeRobotMutationKey() {
  return ['describeRobot', '/describeRobot', 'POST'] as const
}

export function getPostDescribeRobotMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.describeRobot.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.describeRobot.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.describeRobot.post>[0]
      options?: Parameters<typeof client.describeRobot.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeRobotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.describeRobot.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeRobot<
  TError = Exclude<Awaited<ReturnType<typeof client.describeRobot.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.describeRobot.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.describeRobot.post>[0]
            options?: Parameters<typeof client.describeRobot.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDescribeRobotMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDescribeRobotApplicationMutationKey() {
  return ['describeRobotApplication', '/describeRobotApplication', 'POST'] as const
}

export function getPostDescribeRobotApplicationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.describeRobotApplication.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.describeRobotApplication.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.describeRobotApplication.post>[0]
      options?: Parameters<typeof client.describeRobotApplication.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeRobotApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.describeRobotApplication.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeRobotApplication<
  TError = Exclude<Awaited<ReturnType<typeof client.describeRobotApplication.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.describeRobotApplication.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.describeRobotApplication.post>[0]
            options?: Parameters<typeof client.describeRobotApplication.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDescribeRobotApplicationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDescribeSimulationApplicationMutationKey() {
  return ['describeSimulationApplication', '/describeSimulationApplication', 'POST'] as const
}

export function getPostDescribeSimulationApplicationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeSimulationApplication.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.describeSimulationApplication.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.describeSimulationApplication.post>[0]
      options?: Parameters<typeof client.describeSimulationApplication.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeSimulationApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.describeSimulationApplication.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeSimulationApplication<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeSimulationApplication.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.describeSimulationApplication.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.describeSimulationApplication.post>[0]
            options?: Parameters<typeof client.describeSimulationApplication.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDescribeSimulationApplicationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDescribeSimulationJobMutationKey() {
  return ['describeSimulationJob', '/describeSimulationJob', 'POST'] as const
}

export function getPostDescribeSimulationJobMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.describeSimulationJob.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.describeSimulationJob.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.describeSimulationJob.post>[0]
      options?: Parameters<typeof client.describeSimulationJob.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeSimulationJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.describeSimulationJob.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeSimulationJob<
  TError = Exclude<Awaited<ReturnType<typeof client.describeSimulationJob.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.describeSimulationJob.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.describeSimulationJob.post>[0]
            options?: Parameters<typeof client.describeSimulationJob.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDescribeSimulationJobMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDescribeSimulationJobBatchMutationKey() {
  return ['describeSimulationJobBatch', '/describeSimulationJobBatch', 'POST'] as const
}

export function getPostDescribeSimulationJobBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeSimulationJobBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.describeSimulationJobBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.describeSimulationJobBatch.post>[0]
      options?: Parameters<typeof client.describeSimulationJobBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeSimulationJobBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.describeSimulationJobBatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeSimulationJobBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeSimulationJobBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.describeSimulationJobBatch.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.describeSimulationJobBatch.post>[0]
            options?: Parameters<typeof client.describeSimulationJobBatch.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDescribeSimulationJobBatchMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDescribeWorldMutationKey() {
  return ['describeWorld', '/describeWorld', 'POST'] as const
}

export function getPostDescribeWorldMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.describeWorld.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.describeWorld.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.describeWorld.post>[0]
      options?: Parameters<typeof client.describeWorld.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeWorldMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.describeWorld.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeWorld<
  TError = Exclude<Awaited<ReturnType<typeof client.describeWorld.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.describeWorld.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.describeWorld.post>[0]
            options?: Parameters<typeof client.describeWorld.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDescribeWorldMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDescribeWorldExportJobMutationKey() {
  return ['describeWorldExportJob', '/describeWorldExportJob', 'POST'] as const
}

export function getPostDescribeWorldExportJobMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.describeWorldExportJob.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.describeWorldExportJob.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.describeWorldExportJob.post>[0]
      options?: Parameters<typeof client.describeWorldExportJob.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeWorldExportJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.describeWorldExportJob.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeWorldExportJob<
  TError = Exclude<Awaited<ReturnType<typeof client.describeWorldExportJob.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.describeWorldExportJob.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.describeWorldExportJob.post>[0]
            options?: Parameters<typeof client.describeWorldExportJob.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDescribeWorldExportJobMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDescribeWorldGenerationJobMutationKey() {
  return ['describeWorldGenerationJob', '/describeWorldGenerationJob', 'POST'] as const
}

export function getPostDescribeWorldGenerationJobMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeWorldGenerationJob.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.describeWorldGenerationJob.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.describeWorldGenerationJob.post>[0]
      options?: Parameters<typeof client.describeWorldGenerationJob.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeWorldGenerationJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.describeWorldGenerationJob.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeWorldGenerationJob<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeWorldGenerationJob.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.describeWorldGenerationJob.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.describeWorldGenerationJob.post>[0]
            options?: Parameters<typeof client.describeWorldGenerationJob.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDescribeWorldGenerationJobMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDescribeWorldTemplateMutationKey() {
  return ['describeWorldTemplate', '/describeWorldTemplate', 'POST'] as const
}

export function getPostDescribeWorldTemplateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.describeWorldTemplate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.describeWorldTemplate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.describeWorldTemplate.post>[0]
      options?: Parameters<typeof client.describeWorldTemplate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeWorldTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.describeWorldTemplate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeWorldTemplate<
  TError = Exclude<Awaited<ReturnType<typeof client.describeWorldTemplate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.describeWorldTemplate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.describeWorldTemplate.post>[0]
            options?: Parameters<typeof client.describeWorldTemplate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDescribeWorldTemplateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetWorldTemplateBodyMutationKey() {
  return ['getWorldTemplateBody', '/getWorldTemplateBody', 'POST'] as const
}

export function getPostGetWorldTemplateBodyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getWorldTemplateBody.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getWorldTemplateBody.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.getWorldTemplateBody.post>[0]
      options?: Parameters<typeof client.getWorldTemplateBody.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetWorldTemplateBodyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getWorldTemplateBody.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetWorldTemplateBody<
  TError = Exclude<Awaited<ReturnType<typeof client.getWorldTemplateBody.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.getWorldTemplateBody.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.getWorldTemplateBody.post>[0]
            options?: Parameters<typeof client.getWorldTemplateBody.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGetWorldTemplateBodyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListDeploymentJobsMutationKey() {
  return ['listDeploymentJobs', '/listDeploymentJobs', 'POST'] as const
}

export function getPostListDeploymentJobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listDeploymentJobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listDeploymentJobs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.listDeploymentJobs.post>[0]
      options?: Parameters<typeof client.listDeploymentJobs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListDeploymentJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listDeploymentJobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListDeploymentJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.listDeploymentJobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.listDeploymentJobs.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.listDeploymentJobs.post>[0]
            options?: Parameters<typeof client.listDeploymentJobs.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostListDeploymentJobsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListFleetsMutationKey() {
  return ['listFleets', '/listFleets', 'POST'] as const
}

export function getPostListFleetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listFleets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listFleets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.listFleets.post>[0]
      options?: Parameters<typeof client.listFleets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListFleetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listFleets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListFleets<
  TError = Exclude<Awaited<ReturnType<typeof client.listFleets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.listFleets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.listFleets.post>[0]
            options?: Parameters<typeof client.listFleets.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostListFleetsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListRobotApplicationsMutationKey() {
  return ['listRobotApplications', '/listRobotApplications', 'POST'] as const
}

export function getPostListRobotApplicationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listRobotApplications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listRobotApplications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.listRobotApplications.post>[0]
      options?: Parameters<typeof client.listRobotApplications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListRobotApplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listRobotApplications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListRobotApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.listRobotApplications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.listRobotApplications.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.listRobotApplications.post>[0]
            options?: Parameters<typeof client.listRobotApplications.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostListRobotApplicationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListRobotsMutationKey() {
  return ['listRobots', '/listRobots', 'POST'] as const
}

export function getPostListRobotsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listRobots.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listRobots.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.listRobots.post>[0]
      options?: Parameters<typeof client.listRobots.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListRobotsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listRobots.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListRobots<
  TError = Exclude<Awaited<ReturnType<typeof client.listRobots.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.listRobots.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.listRobots.post>[0]
            options?: Parameters<typeof client.listRobots.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostListRobotsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListSimulationApplicationsMutationKey() {
  return ['listSimulationApplications', '/listSimulationApplications', 'POST'] as const
}

export function getPostListSimulationApplicationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.listSimulationApplications.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.listSimulationApplications.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.listSimulationApplications.post>[0]
      options?: Parameters<typeof client.listSimulationApplications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListSimulationApplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listSimulationApplications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListSimulationApplications<
  TError = Exclude<
    Awaited<ReturnType<typeof client.listSimulationApplications.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.listSimulationApplications.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.listSimulationApplications.post>[0]
            options?: Parameters<typeof client.listSimulationApplications.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostListSimulationApplicationsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListSimulationJobBatchesMutationKey() {
  return ['listSimulationJobBatches', '/listSimulationJobBatches', 'POST'] as const
}

export function getPostListSimulationJobBatchesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listSimulationJobBatches.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.listSimulationJobBatches.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.listSimulationJobBatches.post>[0]
      options?: Parameters<typeof client.listSimulationJobBatches.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListSimulationJobBatchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listSimulationJobBatches.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListSimulationJobBatches<
  TError = Exclude<Awaited<ReturnType<typeof client.listSimulationJobBatches.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.listSimulationJobBatches.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.listSimulationJobBatches.post>[0]
            options?: Parameters<typeof client.listSimulationJobBatches.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostListSimulationJobBatchesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListSimulationJobsMutationKey() {
  return ['listSimulationJobs', '/listSimulationJobs', 'POST'] as const
}

export function getPostListSimulationJobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listSimulationJobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listSimulationJobs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.listSimulationJobs.post>[0]
      options?: Parameters<typeof client.listSimulationJobs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListSimulationJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listSimulationJobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListSimulationJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.listSimulationJobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.listSimulationJobs.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.listSimulationJobs.post>[0]
            options?: Parameters<typeof client.listSimulationJobs.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostListSimulationJobsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTagsResourceArnQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTagsResourceArnQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListWorldExportJobsMutationKey() {
  return ['listWorldExportJobs', '/listWorldExportJobs', 'POST'] as const
}

export function getPostListWorldExportJobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listWorldExportJobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listWorldExportJobs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.listWorldExportJobs.post>[0]
      options?: Parameters<typeof client.listWorldExportJobs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListWorldExportJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listWorldExportJobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListWorldExportJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.listWorldExportJobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.listWorldExportJobs.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.listWorldExportJobs.post>[0]
            options?: Parameters<typeof client.listWorldExportJobs.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostListWorldExportJobsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListWorldGenerationJobsMutationKey() {
  return ['listWorldGenerationJobs', '/listWorldGenerationJobs', 'POST'] as const
}

export function getPostListWorldGenerationJobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listWorldGenerationJobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.listWorldGenerationJobs.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.listWorldGenerationJobs.post>[0]
      options?: Parameters<typeof client.listWorldGenerationJobs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListWorldGenerationJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listWorldGenerationJobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListWorldGenerationJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.listWorldGenerationJobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.listWorldGenerationJobs.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.listWorldGenerationJobs.post>[0]
            options?: Parameters<typeof client.listWorldGenerationJobs.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostListWorldGenerationJobsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListWorldTemplatesMutationKey() {
  return ['listWorldTemplates', '/listWorldTemplates', 'POST'] as const
}

export function getPostListWorldTemplatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listWorldTemplates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listWorldTemplates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.listWorldTemplates.post>[0]
      options?: Parameters<typeof client.listWorldTemplates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListWorldTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listWorldTemplates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListWorldTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.listWorldTemplates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.listWorldTemplates.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.listWorldTemplates.post>[0]
            options?: Parameters<typeof client.listWorldTemplates.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostListWorldTemplatesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListWorldsMutationKey() {
  return ['listWorlds', '/listWorlds', 'POST'] as const
}

export function getPostListWorldsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listWorlds.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listWorlds.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.listWorlds.post>[0]
      options?: Parameters<typeof client.listWorlds.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListWorldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listWorlds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListWorlds<
  TError = Exclude<Awaited<ReturnType<typeof client.listWorlds.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.listWorlds.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.listWorlds.post>[0]
            options?: Parameters<typeof client.listWorlds.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostListWorldsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRegisterRobotMutationKey() {
  return ['registerRobot', '/registerRobot', 'POST'] as const
}

export function getPostRegisterRobotMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.registerRobot.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.registerRobot.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.registerRobot.post>[0]
      options?: Parameters<typeof client.registerRobot.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRegisterRobotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.registerRobot.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRegisterRobot<
  TError = Exclude<Awaited<ReturnType<typeof client.registerRobot.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.registerRobot.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.registerRobot.post>[0]
            options?: Parameters<typeof client.registerRobot.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRegisterRobotMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRestartSimulationJobMutationKey() {
  return ['restartSimulationJob', '/restartSimulationJob', 'POST'] as const
}

export function getPostRestartSimulationJobMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.restartSimulationJob.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.restartSimulationJob.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.restartSimulationJob.post>[0]
      options?: Parameters<typeof client.restartSimulationJob.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestartSimulationJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.restartSimulationJob.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRestartSimulationJob<
  TError = Exclude<Awaited<ReturnType<typeof client.restartSimulationJob.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.restartSimulationJob.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.restartSimulationJob.post>[0]
            options?: Parameters<typeof client.restartSimulationJob.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRestartSimulationJobMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostStartSimulationJobBatchMutationKey() {
  return ['startSimulationJobBatch', '/startSimulationJobBatch', 'POST'] as const
}

export function getPostStartSimulationJobBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.startSimulationJobBatch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.startSimulationJobBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.startSimulationJobBatch.post>[0]
      options?: Parameters<typeof client.startSimulationJobBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStartSimulationJobBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.startSimulationJobBatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStartSimulationJobBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.startSimulationJobBatch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.startSimulationJobBatch.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.startSimulationJobBatch.post>[0]
            options?: Parameters<typeof client.startSimulationJobBatch.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostStartSimulationJobBatchMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSyncDeploymentJobMutationKey() {
  return ['syncDeploymentJob', '/syncDeploymentJob', 'POST'] as const
}

export function getPostSyncDeploymentJobMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.syncDeploymentJob.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.syncDeploymentJob.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.syncDeploymentJob.post>[0]
      options?: Parameters<typeof client.syncDeploymentJob.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncDeploymentJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.syncDeploymentJob.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSyncDeploymentJob<
  TError = Exclude<Awaited<ReturnType<typeof client.syncDeploymentJob.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.syncDeploymentJob.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.syncDeploymentJob.post>[0]
            options?: Parameters<typeof client.syncDeploymentJob.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSyncDeploymentJobMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUpdateRobotApplicationMutationKey() {
  return ['updateRobotApplication', '/updateRobotApplication', 'POST'] as const
}

export function getPostUpdateRobotApplicationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.updateRobotApplication.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.updateRobotApplication.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.updateRobotApplication.post>[0]
      options?: Parameters<typeof client.updateRobotApplication.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateRobotApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.updateRobotApplication.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUpdateRobotApplication<
  TError = Exclude<Awaited<ReturnType<typeof client.updateRobotApplication.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.updateRobotApplication.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.updateRobotApplication.post>[0]
            options?: Parameters<typeof client.updateRobotApplication.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUpdateRobotApplicationMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUpdateSimulationApplicationMutationKey() {
  return ['updateSimulationApplication', '/updateSimulationApplication', 'POST'] as const
}

export function getPostUpdateSimulationApplicationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.updateSimulationApplication.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.updateSimulationApplication.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.updateSimulationApplication.post>[0]
      options?: Parameters<typeof client.updateSimulationApplication.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateSimulationApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.updateSimulationApplication.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUpdateSimulationApplication<
  TError = Exclude<
    Awaited<ReturnType<typeof client.updateSimulationApplication.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.updateSimulationApplication.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.updateSimulationApplication.post>[0]
            options?: Parameters<typeof client.updateSimulationApplication.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUpdateSimulationApplicationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUpdateWorldTemplateMutationKey() {
  return ['updateWorldTemplate', '/updateWorldTemplate', 'POST'] as const
}

export function getPostUpdateWorldTemplateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.updateWorldTemplate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.updateWorldTemplate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.updateWorldTemplate.post>[0]
      options?: Parameters<typeof client.updateWorldTemplate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateWorldTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.updateWorldTemplate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUpdateWorldTemplate<
  TError = Exclude<Awaited<ReturnType<typeof client.updateWorldTemplate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.updateWorldTemplate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.updateWorldTemplate.post>[0]
            options?: Parameters<typeof client.updateWorldTemplate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUpdateWorldTemplateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
