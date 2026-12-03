import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostBatchDeleteWorldsKey() {
  return ['batchDeleteWorlds', '/batchDeleteWorlds', 'POST'] as const
}

export function usePostBatchDeleteWorlds<
  TError = Exclude<Awaited<ReturnType<typeof client.batchDeleteWorlds.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.batchDeleteWorlds.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.batchDeleteWorlds.post>[0]
      options?: Parameters<typeof client.batchDeleteWorlds.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBatchDeleteWorldsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.batchDeleteWorlds.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.batchDeleteWorlds.post>[0]
        options?: Parameters<typeof client.batchDeleteWorlds.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.batchDeleteWorlds.post>[0]
            options?: Parameters<typeof client.batchDeleteWorlds.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.batchDeleteWorlds.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBatchDescribeSimulationJobKey() {
  return ['batchDescribeSimulationJob', '/batchDescribeSimulationJob', 'POST'] as const
}

export function usePostBatchDescribeSimulationJob<
  TError = Exclude<
    Awaited<ReturnType<typeof client.batchDescribeSimulationJob.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.batchDescribeSimulationJob.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.batchDescribeSimulationJob.post>[0]
      options?: Parameters<typeof client.batchDescribeSimulationJob.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBatchDescribeSimulationJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.batchDescribeSimulationJob.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.batchDescribeSimulationJob.post>[0]
        options?: Parameters<typeof client.batchDescribeSimulationJob.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.batchDescribeSimulationJob.post>[0]
            options?: Parameters<typeof client.batchDescribeSimulationJob.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.batchDescribeSimulationJob.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCancelDeploymentJobKey() {
  return ['cancelDeploymentJob', '/cancelDeploymentJob', 'POST'] as const
}

export function usePostCancelDeploymentJob<
  TError = Exclude<Awaited<ReturnType<typeof client.cancelDeploymentJob.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.cancelDeploymentJob.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cancelDeploymentJob.post>[0]
      options?: Parameters<typeof client.cancelDeploymentJob.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCancelDeploymentJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.cancelDeploymentJob.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cancelDeploymentJob.post>[0]
        options?: Parameters<typeof client.cancelDeploymentJob.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cancelDeploymentJob.post>[0]
            options?: Parameters<typeof client.cancelDeploymentJob.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cancelDeploymentJob.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCancelSimulationJobKey() {
  return ['cancelSimulationJob', '/cancelSimulationJob', 'POST'] as const
}

export function usePostCancelSimulationJob<
  TError = Exclude<Awaited<ReturnType<typeof client.cancelSimulationJob.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.cancelSimulationJob.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cancelSimulationJob.post>[0]
      options?: Parameters<typeof client.cancelSimulationJob.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCancelSimulationJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.cancelSimulationJob.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cancelSimulationJob.post>[0]
        options?: Parameters<typeof client.cancelSimulationJob.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cancelSimulationJob.post>[0]
            options?: Parameters<typeof client.cancelSimulationJob.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cancelSimulationJob.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCancelSimulationJobBatchKey() {
  return ['cancelSimulationJobBatch', '/cancelSimulationJobBatch', 'POST'] as const
}

export function usePostCancelSimulationJobBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.cancelSimulationJobBatch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cancelSimulationJobBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cancelSimulationJobBatch.post>[0]
      options?: Parameters<typeof client.cancelSimulationJobBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCancelSimulationJobBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.cancelSimulationJobBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cancelSimulationJobBatch.post>[0]
        options?: Parameters<typeof client.cancelSimulationJobBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cancelSimulationJobBatch.post>[0]
            options?: Parameters<typeof client.cancelSimulationJobBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cancelSimulationJobBatch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCancelWorldExportJobKey() {
  return ['cancelWorldExportJob', '/cancelWorldExportJob', 'POST'] as const
}

export function usePostCancelWorldExportJob<
  TError = Exclude<Awaited<ReturnType<typeof client.cancelWorldExportJob.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.cancelWorldExportJob.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cancelWorldExportJob.post>[0]
      options?: Parameters<typeof client.cancelWorldExportJob.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCancelWorldExportJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.cancelWorldExportJob.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cancelWorldExportJob.post>[0]
        options?: Parameters<typeof client.cancelWorldExportJob.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cancelWorldExportJob.post>[0]
            options?: Parameters<typeof client.cancelWorldExportJob.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cancelWorldExportJob.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCancelWorldGenerationJobKey() {
  return ['cancelWorldGenerationJob', '/cancelWorldGenerationJob', 'POST'] as const
}

export function usePostCancelWorldGenerationJob<
  TError = Exclude<Awaited<ReturnType<typeof client.cancelWorldGenerationJob.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.cancelWorldGenerationJob.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cancelWorldGenerationJob.post>[0]
      options?: Parameters<typeof client.cancelWorldGenerationJob.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCancelWorldGenerationJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.cancelWorldGenerationJob.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cancelWorldGenerationJob.post>[0]
        options?: Parameters<typeof client.cancelWorldGenerationJob.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cancelWorldGenerationJob.post>[0]
            options?: Parameters<typeof client.cancelWorldGenerationJob.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cancelWorldGenerationJob.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreateDeploymentJobKey() {
  return ['createDeploymentJob', '/createDeploymentJob', 'POST'] as const
}

export function usePostCreateDeploymentJob<
  TError = Exclude<Awaited<ReturnType<typeof client.createDeploymentJob.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.createDeploymentJob.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.createDeploymentJob.post>[0]
      options?: Parameters<typeof client.createDeploymentJob.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateDeploymentJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.createDeploymentJob.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.createDeploymentJob.post>[0]
        options?: Parameters<typeof client.createDeploymentJob.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.createDeploymentJob.post>[0]
            options?: Parameters<typeof client.createDeploymentJob.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createDeploymentJob.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreateFleetKey() {
  return ['createFleet', '/createFleet', 'POST'] as const
}

export function usePostCreateFleet<
  TError = Exclude<Awaited<ReturnType<typeof client.createFleet.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.createFleet.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.createFleet.post>[0]
      options?: Parameters<typeof client.createFleet.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateFleetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.createFleet.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.createFleet.post>[0]
        options?: Parameters<typeof client.createFleet.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.createFleet.post>[0]
            options?: Parameters<typeof client.createFleet.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createFleet.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreateRobotKey() {
  return ['createRobot', '/createRobot', 'POST'] as const
}

export function usePostCreateRobot<
  TError = Exclude<Awaited<ReturnType<typeof client.createRobot.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.createRobot.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.createRobot.post>[0]
      options?: Parameters<typeof client.createRobot.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateRobotKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.createRobot.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.createRobot.post>[0]
        options?: Parameters<typeof client.createRobot.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.createRobot.post>[0]
            options?: Parameters<typeof client.createRobot.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createRobot.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreateRobotApplicationKey() {
  return ['createRobotApplication', '/createRobotApplication', 'POST'] as const
}

export function usePostCreateRobotApplication<
  TError = Exclude<Awaited<ReturnType<typeof client.createRobotApplication.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.createRobotApplication.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.createRobotApplication.post>[0]
      options?: Parameters<typeof client.createRobotApplication.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateRobotApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.createRobotApplication.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.createRobotApplication.post>[0]
        options?: Parameters<typeof client.createRobotApplication.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.createRobotApplication.post>[0]
            options?: Parameters<typeof client.createRobotApplication.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createRobotApplication.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreateRobotApplicationVersionKey() {
  return ['createRobotApplicationVersion', '/createRobotApplicationVersion', 'POST'] as const
}

export function usePostCreateRobotApplicationVersion<
  TError = Exclude<
    Awaited<ReturnType<typeof client.createRobotApplicationVersion.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.createRobotApplicationVersion.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.createRobotApplicationVersion.post>[0]
      options?: Parameters<typeof client.createRobotApplicationVersion.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateRobotApplicationVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.createRobotApplicationVersion.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.createRobotApplicationVersion.post>[0]
        options?: Parameters<typeof client.createRobotApplicationVersion.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.createRobotApplicationVersion.post>[0]
            options?: Parameters<typeof client.createRobotApplicationVersion.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createRobotApplicationVersion.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreateSimulationApplicationKey() {
  return ['createSimulationApplication', '/createSimulationApplication', 'POST'] as const
}

export function usePostCreateSimulationApplication<
  TError = Exclude<
    Awaited<ReturnType<typeof client.createSimulationApplication.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.createSimulationApplication.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.createSimulationApplication.post>[0]
      options?: Parameters<typeof client.createSimulationApplication.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateSimulationApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.createSimulationApplication.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.createSimulationApplication.post>[0]
        options?: Parameters<typeof client.createSimulationApplication.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.createSimulationApplication.post>[0]
            options?: Parameters<typeof client.createSimulationApplication.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createSimulationApplication.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreateSimulationApplicationVersionKey() {
  return [
    'createSimulationApplicationVersion',
    '/createSimulationApplicationVersion',
    'POST',
  ] as const
}

export function usePostCreateSimulationApplicationVersion<
  TError = Exclude<
    Awaited<ReturnType<typeof client.createSimulationApplicationVersion.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.createSimulationApplicationVersion.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.createSimulationApplicationVersion.post>[0]
      options?: Parameters<typeof client.createSimulationApplicationVersion.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateSimulationApplicationVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.createSimulationApplicationVersion.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.createSimulationApplicationVersion.post>[0]
        options?: Parameters<typeof client.createSimulationApplicationVersion.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.createSimulationApplicationVersion.post>[0]
            options?: Parameters<typeof client.createSimulationApplicationVersion.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createSimulationApplicationVersion.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreateSimulationJobKey() {
  return ['createSimulationJob', '/createSimulationJob', 'POST'] as const
}

export function usePostCreateSimulationJob<
  TError = Exclude<Awaited<ReturnType<typeof client.createSimulationJob.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.createSimulationJob.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.createSimulationJob.post>[0]
      options?: Parameters<typeof client.createSimulationJob.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateSimulationJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.createSimulationJob.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.createSimulationJob.post>[0]
        options?: Parameters<typeof client.createSimulationJob.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.createSimulationJob.post>[0]
            options?: Parameters<typeof client.createSimulationJob.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createSimulationJob.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreateWorldExportJobKey() {
  return ['createWorldExportJob', '/createWorldExportJob', 'POST'] as const
}

export function usePostCreateWorldExportJob<
  TError = Exclude<Awaited<ReturnType<typeof client.createWorldExportJob.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.createWorldExportJob.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.createWorldExportJob.post>[0]
      options?: Parameters<typeof client.createWorldExportJob.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateWorldExportJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.createWorldExportJob.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.createWorldExportJob.post>[0]
        options?: Parameters<typeof client.createWorldExportJob.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.createWorldExportJob.post>[0]
            options?: Parameters<typeof client.createWorldExportJob.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createWorldExportJob.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreateWorldGenerationJobKey() {
  return ['createWorldGenerationJob', '/createWorldGenerationJob', 'POST'] as const
}

export function usePostCreateWorldGenerationJob<
  TError = Exclude<Awaited<ReturnType<typeof client.createWorldGenerationJob.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.createWorldGenerationJob.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.createWorldGenerationJob.post>[0]
      options?: Parameters<typeof client.createWorldGenerationJob.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateWorldGenerationJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.createWorldGenerationJob.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.createWorldGenerationJob.post>[0]
        options?: Parameters<typeof client.createWorldGenerationJob.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.createWorldGenerationJob.post>[0]
            options?: Parameters<typeof client.createWorldGenerationJob.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createWorldGenerationJob.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreateWorldTemplateKey() {
  return ['createWorldTemplate', '/createWorldTemplate', 'POST'] as const
}

export function usePostCreateWorldTemplate<
  TError = Exclude<Awaited<ReturnType<typeof client.createWorldTemplate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.createWorldTemplate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.createWorldTemplate.post>[0]
      options?: Parameters<typeof client.createWorldTemplate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateWorldTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.createWorldTemplate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.createWorldTemplate.post>[0]
        options?: Parameters<typeof client.createWorldTemplate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.createWorldTemplate.post>[0]
            options?: Parameters<typeof client.createWorldTemplate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createWorldTemplate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteFleetKey() {
  return ['deleteFleet', '/deleteFleet', 'POST'] as const
}

export function usePostDeleteFleet<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteFleet.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.deleteFleet.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.deleteFleet.post>[0]
      options?: Parameters<typeof client.deleteFleet.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteFleetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.deleteFleet.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.deleteFleet.post>[0]
        options?: Parameters<typeof client.deleteFleet.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.deleteFleet.post>[0]
            options?: Parameters<typeof client.deleteFleet.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.deleteFleet.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteRobotKey() {
  return ['deleteRobot', '/deleteRobot', 'POST'] as const
}

export function usePostDeleteRobot<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteRobot.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.deleteRobot.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.deleteRobot.post>[0]
      options?: Parameters<typeof client.deleteRobot.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteRobotKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.deleteRobot.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.deleteRobot.post>[0]
        options?: Parameters<typeof client.deleteRobot.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.deleteRobot.post>[0]
            options?: Parameters<typeof client.deleteRobot.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.deleteRobot.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteRobotApplicationKey() {
  return ['deleteRobotApplication', '/deleteRobotApplication', 'POST'] as const
}

export function usePostDeleteRobotApplication<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteRobotApplication.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.deleteRobotApplication.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.deleteRobotApplication.post>[0]
      options?: Parameters<typeof client.deleteRobotApplication.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteRobotApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.deleteRobotApplication.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.deleteRobotApplication.post>[0]
        options?: Parameters<typeof client.deleteRobotApplication.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.deleteRobotApplication.post>[0]
            options?: Parameters<typeof client.deleteRobotApplication.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.deleteRobotApplication.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteSimulationApplicationKey() {
  return ['deleteSimulationApplication', '/deleteSimulationApplication', 'POST'] as const
}

export function usePostDeleteSimulationApplication<
  TError = Exclude<
    Awaited<ReturnType<typeof client.deleteSimulationApplication.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.deleteSimulationApplication.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.deleteSimulationApplication.post>[0]
      options?: Parameters<typeof client.deleteSimulationApplication.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteSimulationApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.deleteSimulationApplication.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.deleteSimulationApplication.post>[0]
        options?: Parameters<typeof client.deleteSimulationApplication.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.deleteSimulationApplication.post>[0]
            options?: Parameters<typeof client.deleteSimulationApplication.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.deleteSimulationApplication.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteWorldTemplateKey() {
  return ['deleteWorldTemplate', '/deleteWorldTemplate', 'POST'] as const
}

export function usePostDeleteWorldTemplate<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteWorldTemplate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.deleteWorldTemplate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.deleteWorldTemplate.post>[0]
      options?: Parameters<typeof client.deleteWorldTemplate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteWorldTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.deleteWorldTemplate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.deleteWorldTemplate.post>[0]
        options?: Parameters<typeof client.deleteWorldTemplate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.deleteWorldTemplate.post>[0]
            options?: Parameters<typeof client.deleteWorldTemplate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.deleteWorldTemplate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeregisterRobotKey() {
  return ['deregisterRobot', '/deregisterRobot', 'POST'] as const
}

export function usePostDeregisterRobot<
  TError = Exclude<Awaited<ReturnType<typeof client.deregisterRobot.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.deregisterRobot.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.deregisterRobot.post>[0]
      options?: Parameters<typeof client.deregisterRobot.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeregisterRobotKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.deregisterRobot.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.deregisterRobot.post>[0]
        options?: Parameters<typeof client.deregisterRobot.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.deregisterRobot.post>[0]
            options?: Parameters<typeof client.deregisterRobot.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.deregisterRobot.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDescribeDeploymentJobKey() {
  return ['describeDeploymentJob', '/describeDeploymentJob', 'POST'] as const
}

export function usePostDescribeDeploymentJob<
  TError = Exclude<Awaited<ReturnType<typeof client.describeDeploymentJob.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.describeDeploymentJob.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.describeDeploymentJob.post>[0]
      options?: Parameters<typeof client.describeDeploymentJob.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeDeploymentJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.describeDeploymentJob.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.describeDeploymentJob.post>[0]
        options?: Parameters<typeof client.describeDeploymentJob.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.describeDeploymentJob.post>[0]
            options?: Parameters<typeof client.describeDeploymentJob.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.describeDeploymentJob.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDescribeFleetKey() {
  return ['describeFleet', '/describeFleet', 'POST'] as const
}

export function usePostDescribeFleet<
  TError = Exclude<Awaited<ReturnType<typeof client.describeFleet.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.describeFleet.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.describeFleet.post>[0]
      options?: Parameters<typeof client.describeFleet.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeFleetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.describeFleet.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.describeFleet.post>[0]
        options?: Parameters<typeof client.describeFleet.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.describeFleet.post>[0]
            options?: Parameters<typeof client.describeFleet.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.describeFleet.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDescribeRobotKey() {
  return ['describeRobot', '/describeRobot', 'POST'] as const
}

export function usePostDescribeRobot<
  TError = Exclude<Awaited<ReturnType<typeof client.describeRobot.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.describeRobot.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.describeRobot.post>[0]
      options?: Parameters<typeof client.describeRobot.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeRobotKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.describeRobot.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.describeRobot.post>[0]
        options?: Parameters<typeof client.describeRobot.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.describeRobot.post>[0]
            options?: Parameters<typeof client.describeRobot.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.describeRobot.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDescribeRobotApplicationKey() {
  return ['describeRobotApplication', '/describeRobotApplication', 'POST'] as const
}

export function usePostDescribeRobotApplication<
  TError = Exclude<Awaited<ReturnType<typeof client.describeRobotApplication.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.describeRobotApplication.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.describeRobotApplication.post>[0]
      options?: Parameters<typeof client.describeRobotApplication.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeRobotApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.describeRobotApplication.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.describeRobotApplication.post>[0]
        options?: Parameters<typeof client.describeRobotApplication.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.describeRobotApplication.post>[0]
            options?: Parameters<typeof client.describeRobotApplication.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.describeRobotApplication.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDescribeSimulationApplicationKey() {
  return ['describeSimulationApplication', '/describeSimulationApplication', 'POST'] as const
}

export function usePostDescribeSimulationApplication<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeSimulationApplication.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.describeSimulationApplication.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.describeSimulationApplication.post>[0]
      options?: Parameters<typeof client.describeSimulationApplication.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeSimulationApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.describeSimulationApplication.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.describeSimulationApplication.post>[0]
        options?: Parameters<typeof client.describeSimulationApplication.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.describeSimulationApplication.post>[0]
            options?: Parameters<typeof client.describeSimulationApplication.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.describeSimulationApplication.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDescribeSimulationJobKey() {
  return ['describeSimulationJob', '/describeSimulationJob', 'POST'] as const
}

export function usePostDescribeSimulationJob<
  TError = Exclude<Awaited<ReturnType<typeof client.describeSimulationJob.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.describeSimulationJob.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.describeSimulationJob.post>[0]
      options?: Parameters<typeof client.describeSimulationJob.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeSimulationJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.describeSimulationJob.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.describeSimulationJob.post>[0]
        options?: Parameters<typeof client.describeSimulationJob.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.describeSimulationJob.post>[0]
            options?: Parameters<typeof client.describeSimulationJob.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.describeSimulationJob.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDescribeSimulationJobBatchKey() {
  return ['describeSimulationJobBatch', '/describeSimulationJobBatch', 'POST'] as const
}

export function usePostDescribeSimulationJobBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeSimulationJobBatch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.describeSimulationJobBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.describeSimulationJobBatch.post>[0]
      options?: Parameters<typeof client.describeSimulationJobBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeSimulationJobBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.describeSimulationJobBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.describeSimulationJobBatch.post>[0]
        options?: Parameters<typeof client.describeSimulationJobBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.describeSimulationJobBatch.post>[0]
            options?: Parameters<typeof client.describeSimulationJobBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.describeSimulationJobBatch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDescribeWorldKey() {
  return ['describeWorld', '/describeWorld', 'POST'] as const
}

export function usePostDescribeWorld<
  TError = Exclude<Awaited<ReturnType<typeof client.describeWorld.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.describeWorld.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.describeWorld.post>[0]
      options?: Parameters<typeof client.describeWorld.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeWorldKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.describeWorld.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.describeWorld.post>[0]
        options?: Parameters<typeof client.describeWorld.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.describeWorld.post>[0]
            options?: Parameters<typeof client.describeWorld.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.describeWorld.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDescribeWorldExportJobKey() {
  return ['describeWorldExportJob', '/describeWorldExportJob', 'POST'] as const
}

export function usePostDescribeWorldExportJob<
  TError = Exclude<Awaited<ReturnType<typeof client.describeWorldExportJob.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.describeWorldExportJob.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.describeWorldExportJob.post>[0]
      options?: Parameters<typeof client.describeWorldExportJob.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeWorldExportJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.describeWorldExportJob.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.describeWorldExportJob.post>[0]
        options?: Parameters<typeof client.describeWorldExportJob.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.describeWorldExportJob.post>[0]
            options?: Parameters<typeof client.describeWorldExportJob.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.describeWorldExportJob.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDescribeWorldGenerationJobKey() {
  return ['describeWorldGenerationJob', '/describeWorldGenerationJob', 'POST'] as const
}

export function usePostDescribeWorldGenerationJob<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeWorldGenerationJob.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.describeWorldGenerationJob.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.describeWorldGenerationJob.post>[0]
      options?: Parameters<typeof client.describeWorldGenerationJob.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeWorldGenerationJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.describeWorldGenerationJob.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.describeWorldGenerationJob.post>[0]
        options?: Parameters<typeof client.describeWorldGenerationJob.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.describeWorldGenerationJob.post>[0]
            options?: Parameters<typeof client.describeWorldGenerationJob.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.describeWorldGenerationJob.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDescribeWorldTemplateKey() {
  return ['describeWorldTemplate', '/describeWorldTemplate', 'POST'] as const
}

export function usePostDescribeWorldTemplate<
  TError = Exclude<Awaited<ReturnType<typeof client.describeWorldTemplate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.describeWorldTemplate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.describeWorldTemplate.post>[0]
      options?: Parameters<typeof client.describeWorldTemplate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeWorldTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.describeWorldTemplate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.describeWorldTemplate.post>[0]
        options?: Parameters<typeof client.describeWorldTemplate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.describeWorldTemplate.post>[0]
            options?: Parameters<typeof client.describeWorldTemplate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.describeWorldTemplate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetWorldTemplateBodyKey() {
  return ['getWorldTemplateBody', '/getWorldTemplateBody', 'POST'] as const
}

export function usePostGetWorldTemplateBody<
  TError = Exclude<Awaited<ReturnType<typeof client.getWorldTemplateBody.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getWorldTemplateBody.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getWorldTemplateBody.post>[0]
      options?: Parameters<typeof client.getWorldTemplateBody.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetWorldTemplateBodyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.getWorldTemplateBody.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getWorldTemplateBody.post>[0]
        options?: Parameters<typeof client.getWorldTemplateBody.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getWorldTemplateBody.post>[0]
            options?: Parameters<typeof client.getWorldTemplateBody.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getWorldTemplateBody.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListDeploymentJobsKey() {
  return ['listDeploymentJobs', '/listDeploymentJobs', 'POST'] as const
}

export function usePostListDeploymentJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.listDeploymentJobs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listDeploymentJobs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listDeploymentJobs.post>[0]
      options?: Parameters<typeof client.listDeploymentJobs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListDeploymentJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.listDeploymentJobs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listDeploymentJobs.post>[0]
        options?: Parameters<typeof client.listDeploymentJobs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listDeploymentJobs.post>[0]
            options?: Parameters<typeof client.listDeploymentJobs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listDeploymentJobs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListFleetsKey() {
  return ['listFleets', '/listFleets', 'POST'] as const
}

export function usePostListFleets<
  TError = Exclude<Awaited<ReturnType<typeof client.listFleets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listFleets.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listFleets.post>[0]
      options?: Parameters<typeof client.listFleets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListFleetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.listFleets.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listFleets.post>[0]
        options?: Parameters<typeof client.listFleets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listFleets.post>[0]
            options?: Parameters<typeof client.listFleets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listFleets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListRobotApplicationsKey() {
  return ['listRobotApplications', '/listRobotApplications', 'POST'] as const
}

export function usePostListRobotApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.listRobotApplications.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listRobotApplications.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listRobotApplications.post>[0]
      options?: Parameters<typeof client.listRobotApplications.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListRobotApplicationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.listRobotApplications.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listRobotApplications.post>[0]
        options?: Parameters<typeof client.listRobotApplications.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listRobotApplications.post>[0]
            options?: Parameters<typeof client.listRobotApplications.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listRobotApplications.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListRobotsKey() {
  return ['listRobots', '/listRobots', 'POST'] as const
}

export function usePostListRobots<
  TError = Exclude<Awaited<ReturnType<typeof client.listRobots.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listRobots.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listRobots.post>[0]
      options?: Parameters<typeof client.listRobots.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListRobotsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.listRobots.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listRobots.post>[0]
        options?: Parameters<typeof client.listRobots.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listRobots.post>[0]
            options?: Parameters<typeof client.listRobots.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listRobots.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListSimulationApplicationsKey() {
  return ['listSimulationApplications', '/listSimulationApplications', 'POST'] as const
}

export function usePostListSimulationApplications<
  TError = Exclude<
    Awaited<ReturnType<typeof client.listSimulationApplications.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.listSimulationApplications.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listSimulationApplications.post>[0]
      options?: Parameters<typeof client.listSimulationApplications.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListSimulationApplicationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.listSimulationApplications.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listSimulationApplications.post>[0]
        options?: Parameters<typeof client.listSimulationApplications.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listSimulationApplications.post>[0]
            options?: Parameters<typeof client.listSimulationApplications.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listSimulationApplications.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListSimulationJobBatchesKey() {
  return ['listSimulationJobBatches', '/listSimulationJobBatches', 'POST'] as const
}

export function usePostListSimulationJobBatches<
  TError = Exclude<Awaited<ReturnType<typeof client.listSimulationJobBatches.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.listSimulationJobBatches.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listSimulationJobBatches.post>[0]
      options?: Parameters<typeof client.listSimulationJobBatches.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListSimulationJobBatchesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.listSimulationJobBatches.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listSimulationJobBatches.post>[0]
        options?: Parameters<typeof client.listSimulationJobBatches.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listSimulationJobBatches.post>[0]
            options?: Parameters<typeof client.listSimulationJobBatches.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listSimulationJobBatches.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListSimulationJobsKey() {
  return ['listSimulationJobs', '/listSimulationJobs', 'POST'] as const
}

export function usePostListSimulationJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.listSimulationJobs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listSimulationJobs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listSimulationJobs.post>[0]
      options?: Parameters<typeof client.listSimulationJobs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListSimulationJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.listSimulationJobs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listSimulationJobs.post>[0]
        options?: Parameters<typeof client.listSimulationJobs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listSimulationJobs.post>[0]
            options?: Parameters<typeof client.listSimulationJobs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listSimulationJobs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTagsResourceArnKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function useGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagsResourceArnKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListWorldExportJobsKey() {
  return ['listWorldExportJobs', '/listWorldExportJobs', 'POST'] as const
}

export function usePostListWorldExportJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.listWorldExportJobs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listWorldExportJobs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listWorldExportJobs.post>[0]
      options?: Parameters<typeof client.listWorldExportJobs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListWorldExportJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.listWorldExportJobs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listWorldExportJobs.post>[0]
        options?: Parameters<typeof client.listWorldExportJobs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listWorldExportJobs.post>[0]
            options?: Parameters<typeof client.listWorldExportJobs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listWorldExportJobs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListWorldGenerationJobsKey() {
  return ['listWorldGenerationJobs', '/listWorldGenerationJobs', 'POST'] as const
}

export function usePostListWorldGenerationJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.listWorldGenerationJobs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.listWorldGenerationJobs.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listWorldGenerationJobs.post>[0]
      options?: Parameters<typeof client.listWorldGenerationJobs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListWorldGenerationJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.listWorldGenerationJobs.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listWorldGenerationJobs.post>[0]
        options?: Parameters<typeof client.listWorldGenerationJobs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listWorldGenerationJobs.post>[0]
            options?: Parameters<typeof client.listWorldGenerationJobs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listWorldGenerationJobs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListWorldTemplatesKey() {
  return ['listWorldTemplates', '/listWorldTemplates', 'POST'] as const
}

export function usePostListWorldTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.listWorldTemplates.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listWorldTemplates.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listWorldTemplates.post>[0]
      options?: Parameters<typeof client.listWorldTemplates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListWorldTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.listWorldTemplates.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listWorldTemplates.post>[0]
        options?: Parameters<typeof client.listWorldTemplates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listWorldTemplates.post>[0]
            options?: Parameters<typeof client.listWorldTemplates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listWorldTemplates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListWorldsKey() {
  return ['listWorlds', '/listWorlds', 'POST'] as const
}

export function usePostListWorlds<
  TError = Exclude<Awaited<ReturnType<typeof client.listWorlds.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listWorlds.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listWorlds.post>[0]
      options?: Parameters<typeof client.listWorlds.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListWorldsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.listWorlds.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listWorlds.post>[0]
        options?: Parameters<typeof client.listWorlds.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listWorlds.post>[0]
            options?: Parameters<typeof client.listWorlds.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listWorlds.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRegisterRobotKey() {
  return ['registerRobot', '/registerRobot', 'POST'] as const
}

export function usePostRegisterRobot<
  TError = Exclude<Awaited<ReturnType<typeof client.registerRobot.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.registerRobot.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.registerRobot.post>[0]
      options?: Parameters<typeof client.registerRobot.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRegisterRobotKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.registerRobot.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.registerRobot.post>[0]
        options?: Parameters<typeof client.registerRobot.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.registerRobot.post>[0]
            options?: Parameters<typeof client.registerRobot.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.registerRobot.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRestartSimulationJobKey() {
  return ['restartSimulationJob', '/restartSimulationJob', 'POST'] as const
}

export function usePostRestartSimulationJob<
  TError = Exclude<Awaited<ReturnType<typeof client.restartSimulationJob.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.restartSimulationJob.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.restartSimulationJob.post>[0]
      options?: Parameters<typeof client.restartSimulationJob.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestartSimulationJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.restartSimulationJob.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.restartSimulationJob.post>[0]
        options?: Parameters<typeof client.restartSimulationJob.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.restartSimulationJob.post>[0]
            options?: Parameters<typeof client.restartSimulationJob.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.restartSimulationJob.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStartSimulationJobBatchKey() {
  return ['startSimulationJobBatch', '/startSimulationJobBatch', 'POST'] as const
}

export function usePostStartSimulationJobBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.startSimulationJobBatch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.startSimulationJobBatch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.startSimulationJobBatch.post>[0]
      options?: Parameters<typeof client.startSimulationJobBatch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStartSimulationJobBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.startSimulationJobBatch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.startSimulationJobBatch.post>[0]
        options?: Parameters<typeof client.startSimulationJobBatch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.startSimulationJobBatch.post>[0]
            options?: Parameters<typeof client.startSimulationJobBatch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.startSimulationJobBatch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSyncDeploymentJobKey() {
  return ['syncDeploymentJob', '/syncDeploymentJob', 'POST'] as const
}

export function usePostSyncDeploymentJob<
  TError = Exclude<Awaited<ReturnType<typeof client.syncDeploymentJob.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.syncDeploymentJob.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.syncDeploymentJob.post>[0]
      options?: Parameters<typeof client.syncDeploymentJob.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncDeploymentJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.syncDeploymentJob.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.syncDeploymentJob.post>[0]
        options?: Parameters<typeof client.syncDeploymentJob.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.syncDeploymentJob.post>[0]
            options?: Parameters<typeof client.syncDeploymentJob.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.syncDeploymentJob.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateRobotApplicationKey() {
  return ['updateRobotApplication', '/updateRobotApplication', 'POST'] as const
}

export function usePostUpdateRobotApplication<
  TError = Exclude<Awaited<ReturnType<typeof client.updateRobotApplication.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.updateRobotApplication.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.updateRobotApplication.post>[0]
      options?: Parameters<typeof client.updateRobotApplication.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateRobotApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.updateRobotApplication.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.updateRobotApplication.post>[0]
        options?: Parameters<typeof client.updateRobotApplication.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.updateRobotApplication.post>[0]
            options?: Parameters<typeof client.updateRobotApplication.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.updateRobotApplication.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateSimulationApplicationKey() {
  return ['updateSimulationApplication', '/updateSimulationApplication', 'POST'] as const
}

export function usePostUpdateSimulationApplication<
  TError = Exclude<
    Awaited<ReturnType<typeof client.updateSimulationApplication.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.updateSimulationApplication.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.updateSimulationApplication.post>[0]
      options?: Parameters<typeof client.updateSimulationApplication.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateSimulationApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.updateSimulationApplication.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.updateSimulationApplication.post>[0]
        options?: Parameters<typeof client.updateSimulationApplication.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.updateSimulationApplication.post>[0]
            options?: Parameters<typeof client.updateSimulationApplication.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.updateSimulationApplication.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateWorldTemplateKey() {
  return ['updateWorldTemplate', '/updateWorldTemplate', 'POST'] as const
}

export function usePostUpdateWorldTemplate<
  TError = Exclude<Awaited<ReturnType<typeof client.updateWorldTemplate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.updateWorldTemplate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.updateWorldTemplate.post>[0]
      options?: Parameters<typeof client.updateWorldTemplate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateWorldTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.updateWorldTemplate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.updateWorldTemplate.post>[0]
        options?: Parameters<typeof client.updateWorldTemplate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.updateWorldTemplate.post>[0]
            options?: Parameters<typeof client.updateWorldTemplate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.updateWorldTemplate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
