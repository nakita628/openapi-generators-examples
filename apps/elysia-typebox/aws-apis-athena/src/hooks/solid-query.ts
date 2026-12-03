import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetAmazonAthenaBatchGetNamedQueryMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.BatchGetNamedQuery',
    '/#X-Amz-Target=AmazonAthena.BatchGetNamedQuery',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaBatchGetNamedQueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.BatchGetNamedQuery']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.BatchGetNamedQuery']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.BatchGetNamedQuery']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.BatchGetNamedQuery']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaBatchGetNamedQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.BatchGetNamedQuery'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaBatchGetNamedQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.BatchGetNamedQuery']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.BatchGetNamedQuery']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.BatchGetNamedQuery']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.BatchGetNamedQuery']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaBatchGetNamedQueryMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaBatchGetPreparedStatementMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.BatchGetPreparedStatement',
    '/#X-Amz-Target=AmazonAthena.BatchGetPreparedStatement',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaBatchGetPreparedStatementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.BatchGetPreparedStatement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.BatchGetPreparedStatement']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.BatchGetPreparedStatement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.BatchGetPreparedStatement']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaBatchGetPreparedStatementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonAthena.BatchGetPreparedStatement'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaBatchGetPreparedStatement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.BatchGetPreparedStatement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonAthena.BatchGetPreparedStatement']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.BatchGetPreparedStatement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.BatchGetPreparedStatement']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaBatchGetPreparedStatementMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaBatchGetQueryExecutionMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.BatchGetQueryExecution',
    '/#X-Amz-Target=AmazonAthena.BatchGetQueryExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaBatchGetQueryExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.BatchGetQueryExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.BatchGetQueryExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.BatchGetQueryExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.BatchGetQueryExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaBatchGetQueryExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonAthena.BatchGetQueryExecution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaBatchGetQueryExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.BatchGetQueryExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonAthena.BatchGetQueryExecution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.BatchGetQueryExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.BatchGetQueryExecution']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaBatchGetQueryExecutionMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaCancelCapacityReservationMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.CancelCapacityReservation',
    '/#X-Amz-Target=AmazonAthena.CancelCapacityReservation',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaCancelCapacityReservationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CancelCapacityReservation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CancelCapacityReservation']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.CancelCapacityReservation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.CancelCapacityReservation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaCancelCapacityReservationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonAthena.CancelCapacityReservation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaCancelCapacityReservation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CancelCapacityReservation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonAthena.CancelCapacityReservation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.CancelCapacityReservation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.CancelCapacityReservation']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaCancelCapacityReservationMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaCreateCapacityReservationMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.CreateCapacityReservation',
    '/#X-Amz-Target=AmazonAthena.CreateCapacityReservation',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaCreateCapacityReservationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreateCapacityReservation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreateCapacityReservation']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.CreateCapacityReservation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.CreateCapacityReservation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaCreateCapacityReservationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonAthena.CreateCapacityReservation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaCreateCapacityReservation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreateCapacityReservation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonAthena.CreateCapacityReservation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.CreateCapacityReservation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.CreateCapacityReservation']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaCreateCapacityReservationMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaCreateDataCatalogMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.CreateDataCatalog',
    '/#X-Amz-Target=AmazonAthena.CreateDataCatalog',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaCreateDataCatalogMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreateDataCatalog']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreateDataCatalog']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.CreateDataCatalog']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.CreateDataCatalog']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaCreateDataCatalogMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.CreateDataCatalog'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaCreateDataCatalog<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreateDataCatalog']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreateDataCatalog']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.CreateDataCatalog']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.CreateDataCatalog']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaCreateDataCatalogMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaCreateNamedQueryMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.CreateNamedQuery',
    '/#X-Amz-Target=AmazonAthena.CreateNamedQuery',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaCreateNamedQueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreateNamedQuery']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreateNamedQuery']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.CreateNamedQuery']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.CreateNamedQuery']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaCreateNamedQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.CreateNamedQuery'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaCreateNamedQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreateNamedQuery']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreateNamedQuery']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.CreateNamedQuery']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.CreateNamedQuery']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaCreateNamedQueryMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaCreateNotebookMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.CreateNotebook',
    '/#X-Amz-Target=AmazonAthena.CreateNotebook',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaCreateNotebookMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreateNotebook']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreateNotebook']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.CreateNotebook']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.CreateNotebook']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaCreateNotebookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.CreateNotebook'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaCreateNotebook<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreateNotebook']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreateNotebook']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.CreateNotebook']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.CreateNotebook']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaCreateNotebookMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaCreatePreparedStatementMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.CreatePreparedStatement',
    '/#X-Amz-Target=AmazonAthena.CreatePreparedStatement',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaCreatePreparedStatementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreatePreparedStatement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreatePreparedStatement']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.CreatePreparedStatement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.CreatePreparedStatement']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaCreatePreparedStatementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonAthena.CreatePreparedStatement'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaCreatePreparedStatement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreatePreparedStatement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonAthena.CreatePreparedStatement']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.CreatePreparedStatement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.CreatePreparedStatement']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaCreatePreparedStatementMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaCreatePresignedNotebookUrlMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.CreatePresignedNotebookUrl',
    '/#X-Amz-Target=AmazonAthena.CreatePresignedNotebookUrl',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaCreatePresignedNotebookUrlMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreatePresignedNotebookUrl']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreatePresignedNotebookUrl']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.CreatePresignedNotebookUrl']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.CreatePresignedNotebookUrl']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaCreatePresignedNotebookUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonAthena.CreatePresignedNotebookUrl'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaCreatePresignedNotebookUrl<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreatePresignedNotebookUrl']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonAthena.CreatePresignedNotebookUrl']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.CreatePresignedNotebookUrl']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.CreatePresignedNotebookUrl']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaCreatePresignedNotebookUrlMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaCreateWorkGroupMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.CreateWorkGroup',
    '/#X-Amz-Target=AmazonAthena.CreateWorkGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaCreateWorkGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreateWorkGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreateWorkGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.CreateWorkGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.CreateWorkGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaCreateWorkGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.CreateWorkGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaCreateWorkGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreateWorkGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.CreateWorkGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.CreateWorkGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.CreateWorkGroup']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaCreateWorkGroupMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaDeleteCapacityReservationMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.DeleteCapacityReservation',
    '/#X-Amz-Target=AmazonAthena.DeleteCapacityReservation',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaDeleteCapacityReservationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteCapacityReservation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteCapacityReservation']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.DeleteCapacityReservation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.DeleteCapacityReservation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaDeleteCapacityReservationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonAthena.DeleteCapacityReservation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaDeleteCapacityReservation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteCapacityReservation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonAthena.DeleteCapacityReservation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.DeleteCapacityReservation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.DeleteCapacityReservation']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaDeleteCapacityReservationMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaDeleteDataCatalogMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.DeleteDataCatalog',
    '/#X-Amz-Target=AmazonAthena.DeleteDataCatalog',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaDeleteDataCatalogMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteDataCatalog']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteDataCatalog']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteDataCatalog']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.DeleteDataCatalog']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaDeleteDataCatalogMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.DeleteDataCatalog'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaDeleteDataCatalog<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteDataCatalog']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteDataCatalog']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.DeleteDataCatalog']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.DeleteDataCatalog']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaDeleteDataCatalogMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaDeleteNamedQueryMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.DeleteNamedQuery',
    '/#X-Amz-Target=AmazonAthena.DeleteNamedQuery',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaDeleteNamedQueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteNamedQuery']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteNamedQuery']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteNamedQuery']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteNamedQuery']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaDeleteNamedQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.DeleteNamedQuery'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaDeleteNamedQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteNamedQuery']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteNamedQuery']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.DeleteNamedQuery']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.DeleteNamedQuery']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaDeleteNamedQueryMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaDeleteNotebookMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.DeleteNotebook',
    '/#X-Amz-Target=AmazonAthena.DeleteNotebook',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaDeleteNotebookMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteNotebook']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteNotebook']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteNotebook']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteNotebook']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaDeleteNotebookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.DeleteNotebook'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaDeleteNotebook<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteNotebook']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteNotebook']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.DeleteNotebook']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.DeleteNotebook']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaDeleteNotebookMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaDeletePreparedStatementMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.DeletePreparedStatement',
    '/#X-Amz-Target=AmazonAthena.DeletePreparedStatement',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaDeletePreparedStatementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeletePreparedStatement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeletePreparedStatement']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.DeletePreparedStatement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.DeletePreparedStatement']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaDeletePreparedStatementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonAthena.DeletePreparedStatement'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaDeletePreparedStatement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeletePreparedStatement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonAthena.DeletePreparedStatement']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.DeletePreparedStatement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.DeletePreparedStatement']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaDeletePreparedStatementMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaDeleteWorkGroupMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.DeleteWorkGroup',
    '/#X-Amz-Target=AmazonAthena.DeleteWorkGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaDeleteWorkGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteWorkGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteWorkGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteWorkGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteWorkGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaDeleteWorkGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.DeleteWorkGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaDeleteWorkGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteWorkGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.DeleteWorkGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.DeleteWorkGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.DeleteWorkGroup']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaDeleteWorkGroupMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaExportNotebookMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ExportNotebook',
    '/#X-Amz-Target=AmazonAthena.ExportNotebook',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaExportNotebookMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ExportNotebook']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ExportNotebook']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ExportNotebook']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ExportNotebook']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaExportNotebookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.ExportNotebook'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaExportNotebook<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ExportNotebook']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ExportNotebook']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ExportNotebook']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ExportNotebook']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaExportNotebookMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaGetCalculationExecutionMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetCalculationExecution',
    '/#X-Amz-Target=AmazonAthena.GetCalculationExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaGetCalculationExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaGetCalculationExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonAthena.GetCalculationExecution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaGetCalculationExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecution']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaGetCalculationExecutionMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaGetCalculationExecutionCodeMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetCalculationExecutionCode',
    '/#X-Amz-Target=AmazonAthena.GetCalculationExecutionCode',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaGetCalculationExecutionCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionCode']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionCode']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionCode']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionCode']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaGetCalculationExecutionCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonAthena.GetCalculationExecutionCode'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaGetCalculationExecutionCode<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionCode']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionCode']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionCode']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionCode']['post']
            >[1]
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
    const mutationDefaults =
      getPostXAmzTargetAmazonAthenaGetCalculationExecutionCodeMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaGetCalculationExecutionStatusMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetCalculationExecutionStatus',
    '/#X-Amz-Target=AmazonAthena.GetCalculationExecutionStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaGetCalculationExecutionStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaGetCalculationExecutionStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonAthena.GetCalculationExecutionStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaGetCalculationExecutionStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetCalculationExecutionStatus']['post']
            >[1]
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
    const mutationDefaults =
      getPostXAmzTargetAmazonAthenaGetCalculationExecutionStatusMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaGetCapacityAssignmentConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetCapacityAssignmentConfiguration',
    '/#X-Amz-Target=AmazonAthena.GetCapacityAssignmentConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaGetCapacityAssignmentConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityAssignmentConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityAssignmentConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityAssignmentConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityAssignmentConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaGetCapacityAssignmentConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonAthena.GetCapacityAssignmentConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaGetCapacityAssignmentConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityAssignmentConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityAssignmentConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityAssignmentConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityAssignmentConfiguration']['post']
            >[1]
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
    const mutationDefaults =
      getPostXAmzTargetAmazonAthenaGetCapacityAssignmentConfigurationMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaGetCapacityReservationMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetCapacityReservation',
    '/#X-Amz-Target=AmazonAthena.GetCapacityReservation',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaGetCapacityReservationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityReservation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityReservation']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityReservation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityReservation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaGetCapacityReservationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonAthena.GetCapacityReservation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaGetCapacityReservation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityReservation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityReservation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityReservation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetCapacityReservation']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaGetCapacityReservationMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaGetDataCatalogMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetDataCatalog',
    '/#X-Amz-Target=AmazonAthena.GetDataCatalog',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaGetDataCatalogMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetDataCatalog']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetDataCatalog']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetDataCatalog']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetDataCatalog']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaGetDataCatalogMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.GetDataCatalog'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaGetDataCatalog<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetDataCatalog']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetDataCatalog']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetDataCatalog']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetDataCatalog']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaGetDataCatalogMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaGetDatabaseMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetDatabase',
    '/#X-Amz-Target=AmazonAthena.GetDatabase',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaGetDatabaseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetDatabase']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetDatabase']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetDatabase']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetDatabase']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaGetDatabaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.GetDatabase'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaGetDatabase<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetDatabase']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetDatabase']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetDatabase']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetDatabase']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaGetDatabaseMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaGetNamedQueryMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetNamedQuery',
    '/#X-Amz-Target=AmazonAthena.GetNamedQuery',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaGetNamedQueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetNamedQuery']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetNamedQuery']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetNamedQuery']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetNamedQuery']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaGetNamedQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.GetNamedQuery'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaGetNamedQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetNamedQuery']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetNamedQuery']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetNamedQuery']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetNamedQuery']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaGetNamedQueryMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaGetNotebookMetadataMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetNotebookMetadata',
    '/#X-Amz-Target=AmazonAthena.GetNotebookMetadata',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaGetNotebookMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetNotebookMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetNotebookMetadata']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetNotebookMetadata']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetNotebookMetadata']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaGetNotebookMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.GetNotebookMetadata'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaGetNotebookMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetNotebookMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetNotebookMetadata']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetNotebookMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetNotebookMetadata']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaGetNotebookMetadataMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaGetPreparedStatementMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetPreparedStatement',
    '/#X-Amz-Target=AmazonAthena.GetPreparedStatement',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaGetPreparedStatementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetPreparedStatement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetPreparedStatement']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetPreparedStatement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetPreparedStatement']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaGetPreparedStatementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.GetPreparedStatement'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaGetPreparedStatement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetPreparedStatement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetPreparedStatement']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetPreparedStatement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetPreparedStatement']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaGetPreparedStatementMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaGetQueryExecutionMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetQueryExecution',
    '/#X-Amz-Target=AmazonAthena.GetQueryExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaGetQueryExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetQueryExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetQueryExecution']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetQueryExecution']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetQueryExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaGetQueryExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.GetQueryExecution'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaGetQueryExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetQueryExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetQueryExecution']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetQueryExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetQueryExecution']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaGetQueryExecutionMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaGetQueryResultsMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetQueryResults',
    '/#X-Amz-Target=AmazonAthena.GetQueryResults',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaGetQueryResultsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetQueryResults']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetQueryResults']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetQueryResults']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetQueryResults']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaGetQueryResultsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.GetQueryResults'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaGetQueryResults<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetQueryResults']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetQueryResults']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetQueryResults']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetQueryResults']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaGetQueryResultsMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaGetQueryRuntimeStatisticsMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetQueryRuntimeStatistics',
    '/#X-Amz-Target=AmazonAthena.GetQueryRuntimeStatistics',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaGetQueryRuntimeStatisticsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetQueryRuntimeStatistics']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetQueryRuntimeStatistics']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetQueryRuntimeStatistics']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.GetQueryRuntimeStatistics']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaGetQueryRuntimeStatisticsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonAthena.GetQueryRuntimeStatistics'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaGetQueryRuntimeStatistics<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetQueryRuntimeStatistics']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonAthena.GetQueryRuntimeStatistics']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetQueryRuntimeStatistics']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetQueryRuntimeStatistics']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaGetQueryRuntimeStatisticsMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaGetSessionMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetSession',
    '/#X-Amz-Target=AmazonAthena.GetSession',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaGetSessionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetSession']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetSession']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetSession']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetSession']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaGetSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.GetSession'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaGetSession<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetSession']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetSession']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetSession']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetSession']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaGetSessionMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaGetSessionStatusMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetSessionStatus',
    '/#X-Amz-Target=AmazonAthena.GetSessionStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaGetSessionStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetSessionStatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetSessionStatus']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetSessionStatus']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetSessionStatus']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaGetSessionStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.GetSessionStatus'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaGetSessionStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetSessionStatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetSessionStatus']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetSessionStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetSessionStatus']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaGetSessionStatusMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaGetTableMetadataMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetTableMetadata',
    '/#X-Amz-Target=AmazonAthena.GetTableMetadata',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaGetTableMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetTableMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetTableMetadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetTableMetadata']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetTableMetadata']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaGetTableMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.GetTableMetadata'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaGetTableMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetTableMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetTableMetadata']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetTableMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetTableMetadata']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaGetTableMetadataMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaGetWorkGroupMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.GetWorkGroup',
    '/#X-Amz-Target=AmazonAthena.GetWorkGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaGetWorkGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetWorkGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetWorkGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetWorkGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetWorkGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaGetWorkGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.GetWorkGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaGetWorkGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetWorkGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.GetWorkGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.GetWorkGroup']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.GetWorkGroup']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaGetWorkGroupMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaImportNotebookMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ImportNotebook',
    '/#X-Amz-Target=AmazonAthena.ImportNotebook',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaImportNotebookMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ImportNotebook']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ImportNotebook']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ImportNotebook']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ImportNotebook']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaImportNotebookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.ImportNotebook'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaImportNotebook<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ImportNotebook']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ImportNotebook']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ImportNotebook']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ImportNotebook']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaImportNotebookMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaListApplicationDPUSizesMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ListApplicationDPUSizes',
    '/#X-Amz-Target=AmazonAthena.ListApplicationDPUSizes',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaListApplicationDPUSizesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListApplicationDPUSizes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListApplicationDPUSizes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.ListApplicationDPUSizes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.ListApplicationDPUSizes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaListApplicationDPUSizesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonAthena.ListApplicationDPUSizes'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaListApplicationDPUSizes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListApplicationDPUSizes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonAthena.ListApplicationDPUSizes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListApplicationDPUSizes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListApplicationDPUSizes']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaListApplicationDPUSizesMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaListCalculationExecutionsMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ListCalculationExecutions',
    '/#X-Amz-Target=AmazonAthena.ListCalculationExecutions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaListCalculationExecutionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListCalculationExecutions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListCalculationExecutions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.ListCalculationExecutions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.ListCalculationExecutions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaListCalculationExecutionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonAthena.ListCalculationExecutions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaListCalculationExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListCalculationExecutions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonAthena.ListCalculationExecutions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListCalculationExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListCalculationExecutions']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaListCalculationExecutionsMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaListCapacityReservationsMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ListCapacityReservations',
    '/#X-Amz-Target=AmazonAthena.ListCapacityReservations',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaListCapacityReservationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListCapacityReservations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListCapacityReservations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.ListCapacityReservations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.ListCapacityReservations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaListCapacityReservationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonAthena.ListCapacityReservations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaListCapacityReservations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListCapacityReservations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonAthena.ListCapacityReservations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListCapacityReservations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListCapacityReservations']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaListCapacityReservationsMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaListDataCatalogsMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ListDataCatalogs',
    '/#X-Amz-Target=AmazonAthena.ListDataCatalogs',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaListDataCatalogsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListDataCatalogs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListDataCatalogs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListDataCatalogs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListDataCatalogs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaListDataCatalogsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.ListDataCatalogs'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaListDataCatalogs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListDataCatalogs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListDataCatalogs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListDataCatalogs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListDataCatalogs']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaListDataCatalogsMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaListDatabasesMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ListDatabases',
    '/#X-Amz-Target=AmazonAthena.ListDatabases',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaListDatabasesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListDatabases']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListDatabases']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListDatabases']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListDatabases']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaListDatabasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.ListDatabases'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaListDatabases<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListDatabases']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListDatabases']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListDatabases']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListDatabases']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaListDatabasesMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaListEngineVersionsMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ListEngineVersions',
    '/#X-Amz-Target=AmazonAthena.ListEngineVersions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaListEngineVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListEngineVersions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListEngineVersions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListEngineVersions']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.ListEngineVersions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaListEngineVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.ListEngineVersions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaListEngineVersions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListEngineVersions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListEngineVersions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListEngineVersions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListEngineVersions']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaListEngineVersionsMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaListExecutorsMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ListExecutors',
    '/#X-Amz-Target=AmazonAthena.ListExecutors',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaListExecutorsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListExecutors']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListExecutors']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListExecutors']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListExecutors']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaListExecutorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.ListExecutors'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaListExecutors<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListExecutors']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListExecutors']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListExecutors']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListExecutors']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaListExecutorsMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaListNamedQueriesMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ListNamedQueries',
    '/#X-Amz-Target=AmazonAthena.ListNamedQueries',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaListNamedQueriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListNamedQueries']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListNamedQueries']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListNamedQueries']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListNamedQueries']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaListNamedQueriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.ListNamedQueries'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaListNamedQueries<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListNamedQueries']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListNamedQueries']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListNamedQueries']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListNamedQueries']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaListNamedQueriesMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaListNotebookMetadataMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ListNotebookMetadata',
    '/#X-Amz-Target=AmazonAthena.ListNotebookMetadata',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaListNotebookMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookMetadata']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookMetadata']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookMetadata']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaListNotebookMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.ListNotebookMetadata'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaListNotebookMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookMetadata']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookMetadata']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaListNotebookMetadataMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaListNotebookSessionsMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ListNotebookSessions',
    '/#X-Amz-Target=AmazonAthena.ListNotebookSessions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaListNotebookSessionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookSessions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookSessions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookSessions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookSessions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaListNotebookSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.ListNotebookSessions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaListNotebookSessions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookSessions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookSessions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookSessions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListNotebookSessions']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaListNotebookSessionsMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaListPreparedStatementsMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ListPreparedStatements',
    '/#X-Amz-Target=AmazonAthena.ListPreparedStatements',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaListPreparedStatementsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListPreparedStatements']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListPreparedStatements']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.ListPreparedStatements']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.ListPreparedStatements']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaListPreparedStatementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonAthena.ListPreparedStatements'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaListPreparedStatements<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListPreparedStatements']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonAthena.ListPreparedStatements']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListPreparedStatements']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListPreparedStatements']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaListPreparedStatementsMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaListQueryExecutionsMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ListQueryExecutions',
    '/#X-Amz-Target=AmazonAthena.ListQueryExecutions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaListQueryExecutionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListQueryExecutions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListQueryExecutions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListQueryExecutions']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.ListQueryExecutions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaListQueryExecutionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.ListQueryExecutions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaListQueryExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListQueryExecutions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListQueryExecutions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListQueryExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListQueryExecutions']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaListQueryExecutionsMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaListSessionsMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ListSessions',
    '/#X-Amz-Target=AmazonAthena.ListSessions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaListSessionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListSessions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListSessions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListSessions']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListSessions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaListSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.ListSessions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaListSessions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListSessions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListSessions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListSessions']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListSessions']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaListSessionsMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaListTableMetadataMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ListTableMetadata',
    '/#X-Amz-Target=AmazonAthena.ListTableMetadata',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaListTableMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListTableMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListTableMetadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListTableMetadata']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.ListTableMetadata']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaListTableMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.ListTableMetadata'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaListTableMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListTableMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListTableMetadata']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListTableMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListTableMetadata']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaListTableMetadataMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ListTagsForResource',
    '/#X-Amz-Target=AmazonAthena.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListTagsForResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.ListTagsForResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListTagsForResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListTagsForResource']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaListWorkGroupsMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.ListWorkGroups',
    '/#X-Amz-Target=AmazonAthena.ListWorkGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaListWorkGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListWorkGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListWorkGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListWorkGroups']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.ListWorkGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaListWorkGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.ListWorkGroups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaListWorkGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListWorkGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.ListWorkGroups']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListWorkGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.ListWorkGroups']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaListWorkGroupsMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaPutCapacityAssignmentConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.PutCapacityAssignmentConfiguration',
    '/#X-Amz-Target=AmazonAthena.PutCapacityAssignmentConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaPutCapacityAssignmentConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonAthena.PutCapacityAssignmentConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonAthena.PutCapacityAssignmentConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.PutCapacityAssignmentConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.PutCapacityAssignmentConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaPutCapacityAssignmentConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonAthena.PutCapacityAssignmentConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaPutCapacityAssignmentConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonAthena.PutCapacityAssignmentConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonAthena.PutCapacityAssignmentConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.PutCapacityAssignmentConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.PutCapacityAssignmentConfiguration']['post']
            >[1]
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
    const mutationDefaults =
      getPostXAmzTargetAmazonAthenaPutCapacityAssignmentConfigurationMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaStartCalculationExecutionMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.StartCalculationExecution',
    '/#X-Amz-Target=AmazonAthena.StartCalculationExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaStartCalculationExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.StartCalculationExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.StartCalculationExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.StartCalculationExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.StartCalculationExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaStartCalculationExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonAthena.StartCalculationExecution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaStartCalculationExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.StartCalculationExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonAthena.StartCalculationExecution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.StartCalculationExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.StartCalculationExecution']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaStartCalculationExecutionMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaStartQueryExecutionMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.StartQueryExecution',
    '/#X-Amz-Target=AmazonAthena.StartQueryExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaStartQueryExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.StartQueryExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.StartQueryExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.StartQueryExecution']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.StartQueryExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaStartQueryExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.StartQueryExecution'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaStartQueryExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.StartQueryExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.StartQueryExecution']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.StartQueryExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.StartQueryExecution']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaStartQueryExecutionMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaStartSessionMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.StartSession',
    '/#X-Amz-Target=AmazonAthena.StartSession',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaStartSessionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.StartSession']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.StartSession']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.StartSession']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.StartSession']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaStartSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.StartSession'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaStartSession<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.StartSession']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.StartSession']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.StartSession']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.StartSession']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaStartSessionMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaStopCalculationExecutionMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.StopCalculationExecution',
    '/#X-Amz-Target=AmazonAthena.StopCalculationExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaStopCalculationExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.StopCalculationExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.StopCalculationExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.StopCalculationExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.StopCalculationExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaStopCalculationExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonAthena.StopCalculationExecution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaStopCalculationExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.StopCalculationExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonAthena.StopCalculationExecution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.StopCalculationExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.StopCalculationExecution']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaStopCalculationExecutionMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaStopQueryExecutionMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.StopQueryExecution',
    '/#X-Amz-Target=AmazonAthena.StopQueryExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaStopQueryExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.StopQueryExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.StopQueryExecution']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.StopQueryExecution']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.StopQueryExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaStopQueryExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.StopQueryExecution'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaStopQueryExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.StopQueryExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.StopQueryExecution']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.StopQueryExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.StopQueryExecution']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaStopQueryExecutionMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaTagResourceMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.TagResource',
    '/#X-Amz-Target=AmazonAthena.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaTagResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.TagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.TagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaTagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.TagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.TagResource']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.TagResource']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.TagResource']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaTagResourceMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaTerminateSessionMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.TerminateSession',
    '/#X-Amz-Target=AmazonAthena.TerminateSession',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaTerminateSessionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.TerminateSession']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.TerminateSession']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.TerminateSession']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.TerminateSession']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaTerminateSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.TerminateSession'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaTerminateSession<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.TerminateSession']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.TerminateSession']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.TerminateSession']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.TerminateSession']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaTerminateSessionMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.UntagResource',
    '/#X-Amz-Target=AmazonAthena.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.UntagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UntagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.UntagResource']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.UntagResource']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaUntagResourceMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaUpdateCapacityReservationMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.UpdateCapacityReservation',
    '/#X-Amz-Target=AmazonAthena.UpdateCapacityReservation',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaUpdateCapacityReservationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateCapacityReservation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateCapacityReservation']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.UpdateCapacityReservation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.UpdateCapacityReservation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaUpdateCapacityReservationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonAthena.UpdateCapacityReservation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaUpdateCapacityReservation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateCapacityReservation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonAthena.UpdateCapacityReservation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.UpdateCapacityReservation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.UpdateCapacityReservation']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaUpdateCapacityReservationMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaUpdateDataCatalogMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.UpdateDataCatalog',
    '/#X-Amz-Target=AmazonAthena.UpdateDataCatalog',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaUpdateDataCatalogMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateDataCatalog']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateDataCatalog']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateDataCatalog']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.UpdateDataCatalog']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaUpdateDataCatalogMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.UpdateDataCatalog'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaUpdateDataCatalog<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateDataCatalog']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateDataCatalog']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.UpdateDataCatalog']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.UpdateDataCatalog']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaUpdateDataCatalogMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaUpdateNamedQueryMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.UpdateNamedQuery',
    '/#X-Amz-Target=AmazonAthena.UpdateNamedQuery',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaUpdateNamedQueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateNamedQuery']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateNamedQuery']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateNamedQuery']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateNamedQuery']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaUpdateNamedQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.UpdateNamedQuery'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaUpdateNamedQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateNamedQuery']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateNamedQuery']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.UpdateNamedQuery']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.UpdateNamedQuery']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaUpdateNamedQueryMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaUpdateNotebookMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.UpdateNotebook',
    '/#X-Amz-Target=AmazonAthena.UpdateNotebook',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaUpdateNotebookMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebook']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebook']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebook']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebook']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaUpdateNotebookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.UpdateNotebook'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaUpdateNotebook<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebook']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebook']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebook']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebook']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaUpdateNotebookMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaUpdateNotebookMetadataMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.UpdateNotebookMetadata',
    '/#X-Amz-Target=AmazonAthena.UpdateNotebookMetadata',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaUpdateNotebookMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebookMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebookMetadata']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebookMetadata']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebookMetadata']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaUpdateNotebookMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonAthena.UpdateNotebookMetadata'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaUpdateNotebookMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebookMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebookMetadata']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebookMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.UpdateNotebookMetadata']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaUpdateNotebookMetadataMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaUpdatePreparedStatementMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.UpdatePreparedStatement',
    '/#X-Amz-Target=AmazonAthena.UpdatePreparedStatement',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaUpdatePreparedStatementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdatePreparedStatement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdatePreparedStatement']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.UpdatePreparedStatement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonAthena.UpdatePreparedStatement']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaUpdatePreparedStatementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonAthena.UpdatePreparedStatement'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaUpdatePreparedStatement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdatePreparedStatement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AmazonAthena.UpdatePreparedStatement']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.UpdatePreparedStatement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.UpdatePreparedStatement']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaUpdatePreparedStatementMutationOptions<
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

export function getPostXAmzTargetAmazonAthenaUpdateWorkGroupMutationKey() {
  return [
    '#X-Amz-Target=AmazonAthena.UpdateWorkGroup',
    '/#X-Amz-Target=AmazonAthena.UpdateWorkGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonAthenaUpdateWorkGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateWorkGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateWorkGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateWorkGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateWorkGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonAthenaUpdateWorkGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonAthena.UpdateWorkGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonAthenaUpdateWorkGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateWorkGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AmazonAthena.UpdateWorkGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.UpdateWorkGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonAthena.UpdateWorkGroup']['post']
            >[1]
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
    const mutationDefaults = getPostXAmzTargetAmazonAthenaUpdateWorkGroupMutationOptions<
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
