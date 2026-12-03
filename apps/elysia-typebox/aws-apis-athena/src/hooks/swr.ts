import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetAmazonAthenaBatchGetNamedQueryKey() {
  return ['#X-Amz-Target=AmazonAthena.BatchGetNamedQuery'] as const
}

export function getXAmzTargetAmazonAthenaBatchGetPreparedStatementKey() {
  return ['#X-Amz-Target=AmazonAthena.BatchGetPreparedStatement'] as const
}

export function getXAmzTargetAmazonAthenaBatchGetQueryExecutionKey() {
  return ['#X-Amz-Target=AmazonAthena.BatchGetQueryExecution'] as const
}

export function getXAmzTargetAmazonAthenaCancelCapacityReservationKey() {
  return ['#X-Amz-Target=AmazonAthena.CancelCapacityReservation'] as const
}

export function getXAmzTargetAmazonAthenaCreateCapacityReservationKey() {
  return ['#X-Amz-Target=AmazonAthena.CreateCapacityReservation'] as const
}

export function getXAmzTargetAmazonAthenaCreateDataCatalogKey() {
  return ['#X-Amz-Target=AmazonAthena.CreateDataCatalog'] as const
}

export function getXAmzTargetAmazonAthenaCreateNamedQueryKey() {
  return ['#X-Amz-Target=AmazonAthena.CreateNamedQuery'] as const
}

export function getXAmzTargetAmazonAthenaCreateNotebookKey() {
  return ['#X-Amz-Target=AmazonAthena.CreateNotebook'] as const
}

export function getXAmzTargetAmazonAthenaCreatePreparedStatementKey() {
  return ['#X-Amz-Target=AmazonAthena.CreatePreparedStatement'] as const
}

export function getXAmzTargetAmazonAthenaCreatePresignedNotebookUrlKey() {
  return ['#X-Amz-Target=AmazonAthena.CreatePresignedNotebookUrl'] as const
}

export function getXAmzTargetAmazonAthenaCreateWorkGroupKey() {
  return ['#X-Amz-Target=AmazonAthena.CreateWorkGroup'] as const
}

export function getXAmzTargetAmazonAthenaDeleteCapacityReservationKey() {
  return ['#X-Amz-Target=AmazonAthena.DeleteCapacityReservation'] as const
}

export function getXAmzTargetAmazonAthenaDeleteDataCatalogKey() {
  return ['#X-Amz-Target=AmazonAthena.DeleteDataCatalog'] as const
}

export function getXAmzTargetAmazonAthenaDeleteNamedQueryKey() {
  return ['#X-Amz-Target=AmazonAthena.DeleteNamedQuery'] as const
}

export function getXAmzTargetAmazonAthenaDeleteNotebookKey() {
  return ['#X-Amz-Target=AmazonAthena.DeleteNotebook'] as const
}

export function getXAmzTargetAmazonAthenaDeletePreparedStatementKey() {
  return ['#X-Amz-Target=AmazonAthena.DeletePreparedStatement'] as const
}

export function getXAmzTargetAmazonAthenaDeleteWorkGroupKey() {
  return ['#X-Amz-Target=AmazonAthena.DeleteWorkGroup'] as const
}

export function getXAmzTargetAmazonAthenaExportNotebookKey() {
  return ['#X-Amz-Target=AmazonAthena.ExportNotebook'] as const
}

export function getXAmzTargetAmazonAthenaGetCalculationExecutionKey() {
  return ['#X-Amz-Target=AmazonAthena.GetCalculationExecution'] as const
}

export function getXAmzTargetAmazonAthenaGetCalculationExecutionCodeKey() {
  return ['#X-Amz-Target=AmazonAthena.GetCalculationExecutionCode'] as const
}

export function getXAmzTargetAmazonAthenaGetCalculationExecutionStatusKey() {
  return ['#X-Amz-Target=AmazonAthena.GetCalculationExecutionStatus'] as const
}

export function getXAmzTargetAmazonAthenaGetCapacityAssignmentConfigurationKey() {
  return ['#X-Amz-Target=AmazonAthena.GetCapacityAssignmentConfiguration'] as const
}

export function getXAmzTargetAmazonAthenaGetCapacityReservationKey() {
  return ['#X-Amz-Target=AmazonAthena.GetCapacityReservation'] as const
}

export function getXAmzTargetAmazonAthenaGetDataCatalogKey() {
  return ['#X-Amz-Target=AmazonAthena.GetDataCatalog'] as const
}

export function getXAmzTargetAmazonAthenaGetDatabaseKey() {
  return ['#X-Amz-Target=AmazonAthena.GetDatabase'] as const
}

export function getXAmzTargetAmazonAthenaGetNamedQueryKey() {
  return ['#X-Amz-Target=AmazonAthena.GetNamedQuery'] as const
}

export function getXAmzTargetAmazonAthenaGetNotebookMetadataKey() {
  return ['#X-Amz-Target=AmazonAthena.GetNotebookMetadata'] as const
}

export function getXAmzTargetAmazonAthenaGetPreparedStatementKey() {
  return ['#X-Amz-Target=AmazonAthena.GetPreparedStatement'] as const
}

export function getXAmzTargetAmazonAthenaGetQueryExecutionKey() {
  return ['#X-Amz-Target=AmazonAthena.GetQueryExecution'] as const
}

export function getXAmzTargetAmazonAthenaGetQueryResultsKey() {
  return ['#X-Amz-Target=AmazonAthena.GetQueryResults'] as const
}

export function getXAmzTargetAmazonAthenaGetQueryRuntimeStatisticsKey() {
  return ['#X-Amz-Target=AmazonAthena.GetQueryRuntimeStatistics'] as const
}

export function getXAmzTargetAmazonAthenaGetSessionKey() {
  return ['#X-Amz-Target=AmazonAthena.GetSession'] as const
}

export function getXAmzTargetAmazonAthenaGetSessionStatusKey() {
  return ['#X-Amz-Target=AmazonAthena.GetSessionStatus'] as const
}

export function getXAmzTargetAmazonAthenaGetTableMetadataKey() {
  return ['#X-Amz-Target=AmazonAthena.GetTableMetadata'] as const
}

export function getXAmzTargetAmazonAthenaGetWorkGroupKey() {
  return ['#X-Amz-Target=AmazonAthena.GetWorkGroup'] as const
}

export function getXAmzTargetAmazonAthenaImportNotebookKey() {
  return ['#X-Amz-Target=AmazonAthena.ImportNotebook'] as const
}

export function getXAmzTargetAmazonAthenaListApplicationDPUSizesKey() {
  return ['#X-Amz-Target=AmazonAthena.ListApplicationDPUSizes'] as const
}

export function getXAmzTargetAmazonAthenaListCalculationExecutionsKey() {
  return ['#X-Amz-Target=AmazonAthena.ListCalculationExecutions'] as const
}

export function getXAmzTargetAmazonAthenaListCapacityReservationsKey() {
  return ['#X-Amz-Target=AmazonAthena.ListCapacityReservations'] as const
}

export function getXAmzTargetAmazonAthenaListDataCatalogsKey() {
  return ['#X-Amz-Target=AmazonAthena.ListDataCatalogs'] as const
}

export function getXAmzTargetAmazonAthenaListDatabasesKey() {
  return ['#X-Amz-Target=AmazonAthena.ListDatabases'] as const
}

export function getXAmzTargetAmazonAthenaListEngineVersionsKey() {
  return ['#X-Amz-Target=AmazonAthena.ListEngineVersions'] as const
}

export function getXAmzTargetAmazonAthenaListExecutorsKey() {
  return ['#X-Amz-Target=AmazonAthena.ListExecutors'] as const
}

export function getXAmzTargetAmazonAthenaListNamedQueriesKey() {
  return ['#X-Amz-Target=AmazonAthena.ListNamedQueries'] as const
}

export function getXAmzTargetAmazonAthenaListNotebookMetadataKey() {
  return ['#X-Amz-Target=AmazonAthena.ListNotebookMetadata'] as const
}

export function getXAmzTargetAmazonAthenaListNotebookSessionsKey() {
  return ['#X-Amz-Target=AmazonAthena.ListNotebookSessions'] as const
}

export function getXAmzTargetAmazonAthenaListPreparedStatementsKey() {
  return ['#X-Amz-Target=AmazonAthena.ListPreparedStatements'] as const
}

export function getXAmzTargetAmazonAthenaListQueryExecutionsKey() {
  return ['#X-Amz-Target=AmazonAthena.ListQueryExecutions'] as const
}

export function getXAmzTargetAmazonAthenaListSessionsKey() {
  return ['#X-Amz-Target=AmazonAthena.ListSessions'] as const
}

export function getXAmzTargetAmazonAthenaListTableMetadataKey() {
  return ['#X-Amz-Target=AmazonAthena.ListTableMetadata'] as const
}

export function getXAmzTargetAmazonAthenaListTagsForResourceKey() {
  return ['#X-Amz-Target=AmazonAthena.ListTagsForResource'] as const
}

export function getXAmzTargetAmazonAthenaListWorkGroupsKey() {
  return ['#X-Amz-Target=AmazonAthena.ListWorkGroups'] as const
}

export function getXAmzTargetAmazonAthenaPutCapacityAssignmentConfigurationKey() {
  return ['#X-Amz-Target=AmazonAthena.PutCapacityAssignmentConfiguration'] as const
}

export function getXAmzTargetAmazonAthenaStartCalculationExecutionKey() {
  return ['#X-Amz-Target=AmazonAthena.StartCalculationExecution'] as const
}

export function getXAmzTargetAmazonAthenaStartQueryExecutionKey() {
  return ['#X-Amz-Target=AmazonAthena.StartQueryExecution'] as const
}

export function getXAmzTargetAmazonAthenaStartSessionKey() {
  return ['#X-Amz-Target=AmazonAthena.StartSession'] as const
}

export function getXAmzTargetAmazonAthenaStopCalculationExecutionKey() {
  return ['#X-Amz-Target=AmazonAthena.StopCalculationExecution'] as const
}

export function getXAmzTargetAmazonAthenaStopQueryExecutionKey() {
  return ['#X-Amz-Target=AmazonAthena.StopQueryExecution'] as const
}

export function getXAmzTargetAmazonAthenaTagResourceKey() {
  return ['#X-Amz-Target=AmazonAthena.TagResource'] as const
}

export function getXAmzTargetAmazonAthenaTerminateSessionKey() {
  return ['#X-Amz-Target=AmazonAthena.TerminateSession'] as const
}

export function getXAmzTargetAmazonAthenaUntagResourceKey() {
  return ['#X-Amz-Target=AmazonAthena.UntagResource'] as const
}

export function getXAmzTargetAmazonAthenaUpdateCapacityReservationKey() {
  return ['#X-Amz-Target=AmazonAthena.UpdateCapacityReservation'] as const
}

export function getXAmzTargetAmazonAthenaUpdateDataCatalogKey() {
  return ['#X-Amz-Target=AmazonAthena.UpdateDataCatalog'] as const
}

export function getXAmzTargetAmazonAthenaUpdateNamedQueryKey() {
  return ['#X-Amz-Target=AmazonAthena.UpdateNamedQuery'] as const
}

export function getXAmzTargetAmazonAthenaUpdateNotebookKey() {
  return ['#X-Amz-Target=AmazonAthena.UpdateNotebook'] as const
}

export function getXAmzTargetAmazonAthenaUpdateNotebookMetadataKey() {
  return ['#X-Amz-Target=AmazonAthena.UpdateNotebookMetadata'] as const
}

export function getXAmzTargetAmazonAthenaUpdatePreparedStatementKey() {
  return ['#X-Amz-Target=AmazonAthena.UpdatePreparedStatement'] as const
}

export function getXAmzTargetAmazonAthenaUpdateWorkGroupKey() {
  return ['#X-Amz-Target=AmazonAthena.UpdateWorkGroup'] as const
}

export function getPostXAmzTargetAmazonAthenaBatchGetNamedQueryKey() {
  return [
    '#X-Amz-Target=AmazonAthena.BatchGetNamedQuery',
    '/#X-Amz-Target=AmazonAthena.BatchGetNamedQuery',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaBatchGetNamedQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.BatchGetNamedQuery']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.BatchGetNamedQuery']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.BatchGetNamedQuery']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.BatchGetNamedQuery']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaBatchGetNamedQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.BatchGetNamedQuery']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.BatchGetNamedQuery']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.BatchGetNamedQuery']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.BatchGetNamedQuery']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.BatchGetNamedQuery']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.BatchGetNamedQuery'].post(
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

export function getPostXAmzTargetAmazonAthenaBatchGetPreparedStatementKey() {
  return [
    '#X-Amz-Target=AmazonAthena.BatchGetPreparedStatement',
    '/#X-Amz-Target=AmazonAthena.BatchGetPreparedStatement',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaBatchGetPreparedStatement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.BatchGetPreparedStatement']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.BatchGetPreparedStatement']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.BatchGetPreparedStatement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.BatchGetPreparedStatement']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaBatchGetPreparedStatementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonAthena.BatchGetPreparedStatement']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.BatchGetPreparedStatement']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.BatchGetPreparedStatement']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.BatchGetPreparedStatement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.BatchGetPreparedStatement']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonAthena.BatchGetPreparedStatement'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonAthenaBatchGetQueryExecutionKey() {
  return [
    '#X-Amz-Target=AmazonAthena.BatchGetQueryExecution',
    '/#X-Amz-Target=AmazonAthena.BatchGetQueryExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaBatchGetQueryExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.BatchGetQueryExecution']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.BatchGetQueryExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.BatchGetQueryExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.BatchGetQueryExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaBatchGetQueryExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.BatchGetQueryExecution']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.BatchGetQueryExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.BatchGetQueryExecution']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.BatchGetQueryExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.BatchGetQueryExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonAthena.BatchGetQueryExecution'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonAthenaCancelCapacityReservationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.CancelCapacityReservation',
    '/#X-Amz-Target=AmazonAthena.CancelCapacityReservation',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaCancelCapacityReservation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CancelCapacityReservation']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CancelCapacityReservation']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.CancelCapacityReservation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.CancelCapacityReservation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaCancelCapacityReservationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonAthena.CancelCapacityReservation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.CancelCapacityReservation']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.CancelCapacityReservation']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.CancelCapacityReservation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.CancelCapacityReservation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonAthena.CancelCapacityReservation'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonAthenaCreateCapacityReservationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.CreateCapacityReservation',
    '/#X-Amz-Target=AmazonAthena.CreateCapacityReservation',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaCreateCapacityReservation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreateCapacityReservation']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreateCapacityReservation']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.CreateCapacityReservation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.CreateCapacityReservation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaCreateCapacityReservationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonAthena.CreateCapacityReservation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.CreateCapacityReservation']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.CreateCapacityReservation']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.CreateCapacityReservation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.CreateCapacityReservation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonAthena.CreateCapacityReservation'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonAthenaCreateDataCatalogKey() {
  return [
    '#X-Amz-Target=AmazonAthena.CreateDataCatalog',
    '/#X-Amz-Target=AmazonAthena.CreateDataCatalog',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaCreateDataCatalog<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreateDataCatalog']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreateDataCatalog']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.CreateDataCatalog']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.CreateDataCatalog']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaCreateDataCatalogKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreateDataCatalog']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.CreateDataCatalog']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.CreateDataCatalog']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.CreateDataCatalog']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.CreateDataCatalog']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.CreateDataCatalog'].post(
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

export function getPostXAmzTargetAmazonAthenaCreateNamedQueryKey() {
  return [
    '#X-Amz-Target=AmazonAthena.CreateNamedQuery',
    '/#X-Amz-Target=AmazonAthena.CreateNamedQuery',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaCreateNamedQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreateNamedQuery']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreateNamedQuery']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.CreateNamedQuery']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.CreateNamedQuery']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaCreateNamedQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreateNamedQuery']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.CreateNamedQuery']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.CreateNamedQuery']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.CreateNamedQuery']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.CreateNamedQuery']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.CreateNamedQuery'].post(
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

export function getPostXAmzTargetAmazonAthenaCreateNotebookKey() {
  return [
    '#X-Amz-Target=AmazonAthena.CreateNotebook',
    '/#X-Amz-Target=AmazonAthena.CreateNotebook',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaCreateNotebook<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreateNotebook']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreateNotebook']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.CreateNotebook']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.CreateNotebook']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaCreateNotebookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreateNotebook']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.CreateNotebook']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.CreateNotebook']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.CreateNotebook']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.CreateNotebook']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.CreateNotebook'].post(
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

export function getPostXAmzTargetAmazonAthenaCreatePreparedStatementKey() {
  return [
    '#X-Amz-Target=AmazonAthena.CreatePreparedStatement',
    '/#X-Amz-Target=AmazonAthena.CreatePreparedStatement',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaCreatePreparedStatement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreatePreparedStatement']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreatePreparedStatement']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.CreatePreparedStatement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.CreatePreparedStatement']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaCreatePreparedStatementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreatePreparedStatement']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.CreatePreparedStatement']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.CreatePreparedStatement']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.CreatePreparedStatement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.CreatePreparedStatement']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonAthena.CreatePreparedStatement'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonAthenaCreatePresignedNotebookUrlKey() {
  return [
    '#X-Amz-Target=AmazonAthena.CreatePresignedNotebookUrl',
    '/#X-Amz-Target=AmazonAthena.CreatePresignedNotebookUrl',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaCreatePresignedNotebookUrl<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreatePresignedNotebookUrl']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreatePresignedNotebookUrl']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.CreatePresignedNotebookUrl']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.CreatePresignedNotebookUrl']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaCreatePresignedNotebookUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonAthena.CreatePresignedNotebookUrl']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.CreatePresignedNotebookUrl']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.CreatePresignedNotebookUrl']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.CreatePresignedNotebookUrl']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.CreatePresignedNotebookUrl']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonAthena.CreatePresignedNotebookUrl'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonAthenaCreateWorkGroupKey() {
  return [
    '#X-Amz-Target=AmazonAthena.CreateWorkGroup',
    '/#X-Amz-Target=AmazonAthena.CreateWorkGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaCreateWorkGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreateWorkGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreateWorkGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.CreateWorkGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.CreateWorkGroup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaCreateWorkGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreateWorkGroup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.CreateWorkGroup']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.CreateWorkGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.CreateWorkGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.CreateWorkGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.CreateWorkGroup'].post(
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

export function getPostXAmzTargetAmazonAthenaDeleteCapacityReservationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.DeleteCapacityReservation',
    '/#X-Amz-Target=AmazonAthena.DeleteCapacityReservation',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaDeleteCapacityReservation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteCapacityReservation']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteCapacityReservation']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.DeleteCapacityReservation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.DeleteCapacityReservation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaDeleteCapacityReservationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonAthena.DeleteCapacityReservation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.DeleteCapacityReservation']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.DeleteCapacityReservation']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.DeleteCapacityReservation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.DeleteCapacityReservation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonAthena.DeleteCapacityReservation'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonAthenaDeleteDataCatalogKey() {
  return [
    '#X-Amz-Target=AmazonAthena.DeleteDataCatalog',
    '/#X-Amz-Target=AmazonAthena.DeleteDataCatalog',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaDeleteDataCatalog<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteDataCatalog']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteDataCatalog']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteDataCatalog']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.DeleteDataCatalog']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaDeleteDataCatalogKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteDataCatalog']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteDataCatalog']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.DeleteDataCatalog']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.DeleteDataCatalog']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.DeleteDataCatalog']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.DeleteDataCatalog'].post(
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

export function getPostXAmzTargetAmazonAthenaDeleteNamedQueryKey() {
  return [
    '#X-Amz-Target=AmazonAthena.DeleteNamedQuery',
    '/#X-Amz-Target=AmazonAthena.DeleteNamedQuery',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaDeleteNamedQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteNamedQuery']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteNamedQuery']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteNamedQuery']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteNamedQuery']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaDeleteNamedQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteNamedQuery']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteNamedQuery']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.DeleteNamedQuery']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.DeleteNamedQuery']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.DeleteNamedQuery']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.DeleteNamedQuery'].post(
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

export function getPostXAmzTargetAmazonAthenaDeleteNotebookKey() {
  return [
    '#X-Amz-Target=AmazonAthena.DeleteNotebook',
    '/#X-Amz-Target=AmazonAthena.DeleteNotebook',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaDeleteNotebook<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteNotebook']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteNotebook']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteNotebook']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteNotebook']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaDeleteNotebookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteNotebook']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteNotebook']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteNotebook']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.DeleteNotebook']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.DeleteNotebook']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.DeleteNotebook'].post(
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

export function getPostXAmzTargetAmazonAthenaDeletePreparedStatementKey() {
  return [
    '#X-Amz-Target=AmazonAthena.DeletePreparedStatement',
    '/#X-Amz-Target=AmazonAthena.DeletePreparedStatement',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaDeletePreparedStatement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeletePreparedStatement']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeletePreparedStatement']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.DeletePreparedStatement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.DeletePreparedStatement']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaDeletePreparedStatementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeletePreparedStatement']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.DeletePreparedStatement']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.DeletePreparedStatement']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.DeletePreparedStatement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.DeletePreparedStatement']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonAthena.DeletePreparedStatement'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonAthenaDeleteWorkGroupKey() {
  return [
    '#X-Amz-Target=AmazonAthena.DeleteWorkGroup',
    '/#X-Amz-Target=AmazonAthena.DeleteWorkGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaDeleteWorkGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteWorkGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteWorkGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteWorkGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteWorkGroup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaDeleteWorkGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteWorkGroup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteWorkGroup']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.DeleteWorkGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.DeleteWorkGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.DeleteWorkGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.DeleteWorkGroup'].post(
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

export function getPostXAmzTargetAmazonAthenaExportNotebookKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ExportNotebook',
    '/#X-Amz-Target=AmazonAthena.ExportNotebook',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaExportNotebook<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ExportNotebook']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ExportNotebook']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ExportNotebook']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ExportNotebook']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaExportNotebookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ExportNotebook']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ExportNotebook']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ExportNotebook']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ExportNotebook']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ExportNotebook']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.ExportNotebook'].post(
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

export function getPostXAmzTargetAmazonAthenaGetCalculationExecutionKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetCalculationExecution',
    '/#X-Amz-Target=AmazonAthena.GetCalculationExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaGetCalculationExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecution']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaGetCalculationExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecution']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecution']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonAthena.GetCalculationExecution'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonAthenaGetCalculationExecutionCodeKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetCalculationExecutionCode',
    '/#X-Amz-Target=AmazonAthena.GetCalculationExecutionCode',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaGetCalculationExecutionCode<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionCode']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionCode']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionCode']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionCode']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaGetCalculationExecutionCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionCode']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionCode']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionCode']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionCode']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionCode']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonAthena.GetCalculationExecutionCode'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonAthenaGetCalculationExecutionStatusKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetCalculationExecutionStatus',
    '/#X-Amz-Target=AmazonAthena.GetCalculationExecutionStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaGetCalculationExecutionStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionStatus']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaGetCalculationExecutionStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionStatus']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonAthena.GetCalculationExecutionStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonAthenaGetCapacityAssignmentConfigurationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetCapacityAssignmentConfiguration',
    '/#X-Amz-Target=AmazonAthena.GetCapacityAssignmentConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaGetCapacityAssignmentConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityAssignmentConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityAssignmentConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityAssignmentConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityAssignmentConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaGetCapacityAssignmentConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityAssignmentConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityAssignmentConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityAssignmentConfiguration']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityAssignmentConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityAssignmentConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonAthena.GetCapacityAssignmentConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonAthenaGetCapacityReservationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetCapacityReservation',
    '/#X-Amz-Target=AmazonAthena.GetCapacityReservation',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaGetCapacityReservation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityReservation']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityReservation']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityReservation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityReservation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaGetCapacityReservationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityReservation']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityReservation']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityReservation']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityReservation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityReservation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonAthena.GetCapacityReservation'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonAthenaGetDataCatalogKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetDataCatalog',
    '/#X-Amz-Target=AmazonAthena.GetDataCatalog',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaGetDataCatalog<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetDataCatalog']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetDataCatalog']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetDataCatalog']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetDataCatalog']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaGetDataCatalogKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetDataCatalog']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetDataCatalog']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetDataCatalog']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetDataCatalog']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetDataCatalog']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.GetDataCatalog'].post(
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

export function getPostXAmzTargetAmazonAthenaGetDatabaseKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetDatabase',
    '/#X-Amz-Target=AmazonAthena.GetDatabase',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaGetDatabase<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetDatabase']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetDatabase']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetDatabase']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetDatabase']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaGetDatabaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetDatabase']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetDatabase']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetDatabase']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetDatabase']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetDatabase']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.GetDatabase'].post(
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

export function getPostXAmzTargetAmazonAthenaGetNamedQueryKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetNamedQuery',
    '/#X-Amz-Target=AmazonAthena.GetNamedQuery',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaGetNamedQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetNamedQuery']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetNamedQuery']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetNamedQuery']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetNamedQuery']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaGetNamedQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetNamedQuery']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetNamedQuery']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetNamedQuery']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetNamedQuery']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetNamedQuery']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.GetNamedQuery'].post(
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

export function getPostXAmzTargetAmazonAthenaGetNotebookMetadataKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetNotebookMetadata',
    '/#X-Amz-Target=AmazonAthena.GetNotebookMetadata',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaGetNotebookMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetNotebookMetadata']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetNotebookMetadata']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetNotebookMetadata']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetNotebookMetadata']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaGetNotebookMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetNotebookMetadata']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.GetNotebookMetadata']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.GetNotebookMetadata']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetNotebookMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetNotebookMetadata']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.GetNotebookMetadata'].post(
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

export function getPostXAmzTargetAmazonAthenaGetPreparedStatementKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetPreparedStatement',
    '/#X-Amz-Target=AmazonAthena.GetPreparedStatement',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaGetPreparedStatement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetPreparedStatement']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetPreparedStatement']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetPreparedStatement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetPreparedStatement']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaGetPreparedStatementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetPreparedStatement']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.GetPreparedStatement']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.GetPreparedStatement']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetPreparedStatement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetPreparedStatement']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonAthena.GetPreparedStatement'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonAthenaGetQueryExecutionKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetQueryExecution',
    '/#X-Amz-Target=AmazonAthena.GetQueryExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaGetQueryExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetQueryExecution']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetQueryExecution']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetQueryExecution']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetQueryExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaGetQueryExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetQueryExecution']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetQueryExecution']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.GetQueryExecution']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetQueryExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetQueryExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.GetQueryExecution'].post(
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

export function getPostXAmzTargetAmazonAthenaGetQueryResultsKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetQueryResults',
    '/#X-Amz-Target=AmazonAthena.GetQueryResults',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaGetQueryResults<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetQueryResults']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetQueryResults']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetQueryResults']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetQueryResults']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaGetQueryResultsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetQueryResults']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetQueryResults']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.GetQueryResults']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetQueryResults']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetQueryResults']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.GetQueryResults'].post(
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

export function getPostXAmzTargetAmazonAthenaGetQueryRuntimeStatisticsKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetQueryRuntimeStatistics',
    '/#X-Amz-Target=AmazonAthena.GetQueryRuntimeStatistics',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaGetQueryRuntimeStatistics<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetQueryRuntimeStatistics']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetQueryRuntimeStatistics']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetQueryRuntimeStatistics']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetQueryRuntimeStatistics']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaGetQueryRuntimeStatisticsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonAthena.GetQueryRuntimeStatistics']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.GetQueryRuntimeStatistics']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.GetQueryRuntimeStatistics']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetQueryRuntimeStatistics']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetQueryRuntimeStatistics']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonAthena.GetQueryRuntimeStatistics'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonAthenaGetSessionKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetSession',
    '/#X-Amz-Target=AmazonAthena.GetSession',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaGetSession<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetSession']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetSession']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetSession']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetSession']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaGetSessionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetSession']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetSession']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetSession']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetSession']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetSession']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.GetSession'].post(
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

export function getPostXAmzTargetAmazonAthenaGetSessionStatusKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetSessionStatus',
    '/#X-Amz-Target=AmazonAthena.GetSessionStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaGetSessionStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetSessionStatus']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetSessionStatus']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetSessionStatus']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetSessionStatus']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaGetSessionStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetSessionStatus']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetSessionStatus']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.GetSessionStatus']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetSessionStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetSessionStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.GetSessionStatus'].post(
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

export function getPostXAmzTargetAmazonAthenaGetTableMetadataKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetTableMetadata',
    '/#X-Amz-Target=AmazonAthena.GetTableMetadata',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaGetTableMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetTableMetadata']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetTableMetadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetTableMetadata']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetTableMetadata']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaGetTableMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetTableMetadata']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetTableMetadata']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.GetTableMetadata']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetTableMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetTableMetadata']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.GetTableMetadata'].post(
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

export function getPostXAmzTargetAmazonAthenaGetWorkGroupKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetWorkGroup',
    '/#X-Amz-Target=AmazonAthena.GetWorkGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaGetWorkGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetWorkGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetWorkGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetWorkGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetWorkGroup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaGetWorkGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetWorkGroup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetWorkGroup']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetWorkGroup']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetWorkGroup']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetWorkGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.GetWorkGroup'].post(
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

export function getPostXAmzTargetAmazonAthenaImportNotebookKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ImportNotebook',
    '/#X-Amz-Target=AmazonAthena.ImportNotebook',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaImportNotebook<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ImportNotebook']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ImportNotebook']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ImportNotebook']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ImportNotebook']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaImportNotebookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ImportNotebook']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ImportNotebook']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ImportNotebook']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ImportNotebook']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ImportNotebook']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.ImportNotebook'].post(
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

export function getPostXAmzTargetAmazonAthenaListApplicationDPUSizesKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ListApplicationDPUSizes',
    '/#X-Amz-Target=AmazonAthena.ListApplicationDPUSizes',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaListApplicationDPUSizes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListApplicationDPUSizes']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListApplicationDPUSizes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.ListApplicationDPUSizes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.ListApplicationDPUSizes']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaListApplicationDPUSizesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListApplicationDPUSizes']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.ListApplicationDPUSizes']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.ListApplicationDPUSizes']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListApplicationDPUSizes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListApplicationDPUSizes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonAthena.ListApplicationDPUSizes'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonAthenaListCalculationExecutionsKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ListCalculationExecutions',
    '/#X-Amz-Target=AmazonAthena.ListCalculationExecutions',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaListCalculationExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListCalculationExecutions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListCalculationExecutions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.ListCalculationExecutions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.ListCalculationExecutions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaListCalculationExecutionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonAthena.ListCalculationExecutions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.ListCalculationExecutions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.ListCalculationExecutions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListCalculationExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListCalculationExecutions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonAthena.ListCalculationExecutions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonAthenaListCapacityReservationsKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ListCapacityReservations',
    '/#X-Amz-Target=AmazonAthena.ListCapacityReservations',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaListCapacityReservations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListCapacityReservations']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListCapacityReservations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.ListCapacityReservations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.ListCapacityReservations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaListCapacityReservationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListCapacityReservations']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.ListCapacityReservations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.ListCapacityReservations']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListCapacityReservations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListCapacityReservations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonAthena.ListCapacityReservations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonAthenaListDataCatalogsKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ListDataCatalogs',
    '/#X-Amz-Target=AmazonAthena.ListDataCatalogs',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaListDataCatalogs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListDataCatalogs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListDataCatalogs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListDataCatalogs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListDataCatalogs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaListDataCatalogsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListDataCatalogs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListDataCatalogs']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.ListDataCatalogs']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListDataCatalogs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListDataCatalogs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.ListDataCatalogs'].post(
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

export function getPostXAmzTargetAmazonAthenaListDatabasesKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ListDatabases',
    '/#X-Amz-Target=AmazonAthena.ListDatabases',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaListDatabases<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListDatabases']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListDatabases']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListDatabases']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListDatabases']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaListDatabasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListDatabases']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListDatabases']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListDatabases']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListDatabases']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListDatabases']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.ListDatabases'].post(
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

export function getPostXAmzTargetAmazonAthenaListEngineVersionsKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ListEngineVersions',
    '/#X-Amz-Target=AmazonAthena.ListEngineVersions',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaListEngineVersions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListEngineVersions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListEngineVersions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListEngineVersions']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.ListEngineVersions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaListEngineVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListEngineVersions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.ListEngineVersions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.ListEngineVersions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListEngineVersions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListEngineVersions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.ListEngineVersions'].post(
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

export function getPostXAmzTargetAmazonAthenaListExecutorsKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ListExecutors',
    '/#X-Amz-Target=AmazonAthena.ListExecutors',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaListExecutors<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListExecutors']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListExecutors']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListExecutors']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListExecutors']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaListExecutorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListExecutors']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListExecutors']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListExecutors']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListExecutors']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListExecutors']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.ListExecutors'].post(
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

export function getPostXAmzTargetAmazonAthenaListNamedQueriesKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ListNamedQueries',
    '/#X-Amz-Target=AmazonAthena.ListNamedQueries',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaListNamedQueries<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListNamedQueries']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListNamedQueries']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListNamedQueries']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListNamedQueries']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaListNamedQueriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListNamedQueries']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListNamedQueries']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.ListNamedQueries']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListNamedQueries']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListNamedQueries']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.ListNamedQueries'].post(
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

export function getPostXAmzTargetAmazonAthenaListNotebookMetadataKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ListNotebookMetadata',
    '/#X-Amz-Target=AmazonAthena.ListNotebookMetadata',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaListNotebookMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookMetadata']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookMetadata']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookMetadata']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookMetadata']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaListNotebookMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookMetadata']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookMetadata']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookMetadata']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookMetadata']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonAthena.ListNotebookMetadata'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonAthenaListNotebookSessionsKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ListNotebookSessions',
    '/#X-Amz-Target=AmazonAthena.ListNotebookSessions',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaListNotebookSessions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookSessions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookSessions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookSessions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookSessions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaListNotebookSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookSessions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookSessions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookSessions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookSessions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookSessions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonAthena.ListNotebookSessions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonAthenaListPreparedStatementsKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ListPreparedStatements',
    '/#X-Amz-Target=AmazonAthena.ListPreparedStatements',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaListPreparedStatements<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListPreparedStatements']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListPreparedStatements']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.ListPreparedStatements']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.ListPreparedStatements']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaListPreparedStatementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListPreparedStatements']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.ListPreparedStatements']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.ListPreparedStatements']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListPreparedStatements']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListPreparedStatements']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonAthena.ListPreparedStatements'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonAthenaListQueryExecutionsKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ListQueryExecutions',
    '/#X-Amz-Target=AmazonAthena.ListQueryExecutions',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaListQueryExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListQueryExecutions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListQueryExecutions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListQueryExecutions']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.ListQueryExecutions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaListQueryExecutionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListQueryExecutions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.ListQueryExecutions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.ListQueryExecutions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListQueryExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListQueryExecutions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.ListQueryExecutions'].post(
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

export function getPostXAmzTargetAmazonAthenaListSessionsKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ListSessions',
    '/#X-Amz-Target=AmazonAthena.ListSessions',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaListSessions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListSessions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListSessions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListSessions']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListSessions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaListSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListSessions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListSessions']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListSessions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListSessions']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListSessions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.ListSessions'].post(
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

export function getPostXAmzTargetAmazonAthenaListTableMetadataKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ListTableMetadata',
    '/#X-Amz-Target=AmazonAthena.ListTableMetadata',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaListTableMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListTableMetadata']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListTableMetadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListTableMetadata']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.ListTableMetadata']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaListTableMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListTableMetadata']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListTableMetadata']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.ListTableMetadata']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListTableMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListTableMetadata']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.ListTableMetadata'].post(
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

export function getPostXAmzTargetAmazonAthenaListTagsForResourceKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ListTagsForResource',
    '/#X-Amz-Target=AmazonAthena.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListTagsForResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListTagsForResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListTagsForResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.ListTagsForResource']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.ListTagsForResource'].post(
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

export function getPostXAmzTargetAmazonAthenaListWorkGroupsKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ListWorkGroups',
    '/#X-Amz-Target=AmazonAthena.ListWorkGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaListWorkGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListWorkGroups']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListWorkGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListWorkGroups']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListWorkGroups']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaListWorkGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListWorkGroups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListWorkGroups']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListWorkGroups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListWorkGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListWorkGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.ListWorkGroups'].post(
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

export function getPostXAmzTargetAmazonAthenaPutCapacityAssignmentConfigurationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.PutCapacityAssignmentConfiguration',
    '/#X-Amz-Target=AmazonAthena.PutCapacityAssignmentConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaPutCapacityAssignmentConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonAthena.PutCapacityAssignmentConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonAthena.PutCapacityAssignmentConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.PutCapacityAssignmentConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.PutCapacityAssignmentConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaPutCapacityAssignmentConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonAthena.PutCapacityAssignmentConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.PutCapacityAssignmentConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.PutCapacityAssignmentConfiguration']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.PutCapacityAssignmentConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.PutCapacityAssignmentConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonAthena.PutCapacityAssignmentConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonAthenaStartCalculationExecutionKey() {
  return [
    '#X-Amz-Target=AmazonAthena.StartCalculationExecution',
    '/#X-Amz-Target=AmazonAthena.StartCalculationExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaStartCalculationExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.StartCalculationExecution']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.StartCalculationExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.StartCalculationExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.StartCalculationExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaStartCalculationExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonAthena.StartCalculationExecution']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.StartCalculationExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.StartCalculationExecution']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.StartCalculationExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.StartCalculationExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonAthena.StartCalculationExecution'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonAthenaStartQueryExecutionKey() {
  return [
    '#X-Amz-Target=AmazonAthena.StartQueryExecution',
    '/#X-Amz-Target=AmazonAthena.StartQueryExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaStartQueryExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.StartQueryExecution']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.StartQueryExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.StartQueryExecution']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.StartQueryExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaStartQueryExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.StartQueryExecution']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.StartQueryExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.StartQueryExecution']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.StartQueryExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.StartQueryExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.StartQueryExecution'].post(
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

export function getPostXAmzTargetAmazonAthenaStartSessionKey() {
  return [
    '#X-Amz-Target=AmazonAthena.StartSession',
    '/#X-Amz-Target=AmazonAthena.StartSession',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaStartSession<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.StartSession']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.StartSession']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.StartSession']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.StartSession']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaStartSessionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.StartSession']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.StartSession']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.StartSession']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.StartSession']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.StartSession']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.StartSession'].post(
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

export function getPostXAmzTargetAmazonAthenaStopCalculationExecutionKey() {
  return [
    '#X-Amz-Target=AmazonAthena.StopCalculationExecution',
    '/#X-Amz-Target=AmazonAthena.StopCalculationExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaStopCalculationExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.StopCalculationExecution']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.StopCalculationExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.StopCalculationExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.StopCalculationExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaStopCalculationExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.StopCalculationExecution']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.StopCalculationExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.StopCalculationExecution']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.StopCalculationExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.StopCalculationExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonAthena.StopCalculationExecution'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonAthenaStopQueryExecutionKey() {
  return [
    '#X-Amz-Target=AmazonAthena.StopQueryExecution',
    '/#X-Amz-Target=AmazonAthena.StopQueryExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaStopQueryExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.StopQueryExecution']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.StopQueryExecution']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.StopQueryExecution']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.StopQueryExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaStopQueryExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.StopQueryExecution']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.StopQueryExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.StopQueryExecution']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.StopQueryExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.StopQueryExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.StopQueryExecution'].post(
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

export function getPostXAmzTargetAmazonAthenaTagResourceKey() {
  return [
    '#X-Amz-Target=AmazonAthena.TagResource',
    '/#X-Amz-Target=AmazonAthena.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaTagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.TagResource']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.TagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.TagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.TagResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.TagResource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.TagResource']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.TagResource'].post(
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

export function getPostXAmzTargetAmazonAthenaTerminateSessionKey() {
  return [
    '#X-Amz-Target=AmazonAthena.TerminateSession',
    '/#X-Amz-Target=AmazonAthena.TerminateSession',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaTerminateSession<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.TerminateSession']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.TerminateSession']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.TerminateSession']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.TerminateSession']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaTerminateSessionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.TerminateSession']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.TerminateSession']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.TerminateSession']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.TerminateSession']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.TerminateSession']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.TerminateSession'].post(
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

export function getPostXAmzTargetAmazonAthenaUntagResourceKey() {
  return [
    '#X-Amz-Target=AmazonAthena.UntagResource',
    '/#X-Amz-Target=AmazonAthena.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.UntagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UntagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.UntagResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.UntagResource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.UntagResource']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.UntagResource'].post(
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

export function getPostXAmzTargetAmazonAthenaUpdateCapacityReservationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.UpdateCapacityReservation',
    '/#X-Amz-Target=AmazonAthena.UpdateCapacityReservation',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaUpdateCapacityReservation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateCapacityReservation']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateCapacityReservation']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.UpdateCapacityReservation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.UpdateCapacityReservation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaUpdateCapacityReservationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AmazonAthena.UpdateCapacityReservation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.UpdateCapacityReservation']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.UpdateCapacityReservation']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.UpdateCapacityReservation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.UpdateCapacityReservation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonAthena.UpdateCapacityReservation'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonAthenaUpdateDataCatalogKey() {
  return [
    '#X-Amz-Target=AmazonAthena.UpdateDataCatalog',
    '/#X-Amz-Target=AmazonAthena.UpdateDataCatalog',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaUpdateDataCatalog<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateDataCatalog']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateDataCatalog']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateDataCatalog']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.UpdateDataCatalog']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaUpdateDataCatalogKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateDataCatalog']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateDataCatalog']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.UpdateDataCatalog']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.UpdateDataCatalog']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.UpdateDataCatalog']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.UpdateDataCatalog'].post(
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

export function getPostXAmzTargetAmazonAthenaUpdateNamedQueryKey() {
  return [
    '#X-Amz-Target=AmazonAthena.UpdateNamedQuery',
    '/#X-Amz-Target=AmazonAthena.UpdateNamedQuery',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaUpdateNamedQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateNamedQuery']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateNamedQuery']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateNamedQuery']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateNamedQuery']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaUpdateNamedQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateNamedQuery']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateNamedQuery']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.UpdateNamedQuery']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.UpdateNamedQuery']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.UpdateNamedQuery']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.UpdateNamedQuery'].post(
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

export function getPostXAmzTargetAmazonAthenaUpdateNotebookKey() {
  return [
    '#X-Amz-Target=AmazonAthena.UpdateNotebook',
    '/#X-Amz-Target=AmazonAthena.UpdateNotebook',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaUpdateNotebook<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebook']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebook']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebook']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebook']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaUpdateNotebookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebook']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebook']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebook']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebook']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebook']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.UpdateNotebook'].post(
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

export function getPostXAmzTargetAmazonAthenaUpdateNotebookMetadataKey() {
  return [
    '#X-Amz-Target=AmazonAthena.UpdateNotebookMetadata',
    '/#X-Amz-Target=AmazonAthena.UpdateNotebookMetadata',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaUpdateNotebookMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebookMetadata']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebookMetadata']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebookMetadata']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebookMetadata']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaUpdateNotebookMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebookMetadata']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebookMetadata']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebookMetadata']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebookMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebookMetadata']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonAthena.UpdateNotebookMetadata'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonAthenaUpdatePreparedStatementKey() {
  return [
    '#X-Amz-Target=AmazonAthena.UpdatePreparedStatement',
    '/#X-Amz-Target=AmazonAthena.UpdatePreparedStatement',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaUpdatePreparedStatement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdatePreparedStatement']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdatePreparedStatement']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.UpdatePreparedStatement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.UpdatePreparedStatement']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaUpdatePreparedStatementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdatePreparedStatement']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.UpdatePreparedStatement']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.UpdatePreparedStatement']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.UpdatePreparedStatement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.UpdatePreparedStatement']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AmazonAthena.UpdatePreparedStatement'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAmazonAthenaUpdateWorkGroupKey() {
  return [
    '#X-Amz-Target=AmazonAthena.UpdateWorkGroup',
    '/#X-Amz-Target=AmazonAthena.UpdateWorkGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAmazonAthenaUpdateWorkGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateWorkGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateWorkGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateWorkGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateWorkGroup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAmazonAthenaUpdateWorkGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateWorkGroup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateWorkGroup']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AmazonAthena.UpdateWorkGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.UpdateWorkGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.UpdateWorkGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AmazonAthena.UpdateWorkGroup'].post(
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
